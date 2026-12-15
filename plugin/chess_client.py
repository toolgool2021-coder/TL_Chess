"""Transport adapter for TL Chess. Call blocking methods from a plugin worker thread.

load() returns a dict or None. save(dict) must store the refresh token securely.
Do not print tokens or put them in chat messages.
"""
import json
import time
import urllib.error
import urllib.parse
import urllib.request

API_KEY = "AIzaSyD-sM437iKLkppSH3LqoBIJk6sTsuTRWvI"
FUNCTION_URL = "https://europe-west1-tl-chess.cloudfunctions.net/chessApi"


class ChessError(Exception):
    pass


class ChessClient:
    def __init__(self, load, save, timeout=35):
        self.load = load
        self.save = save
        self.timeout = timeout
        self.session = None
        self.expires = 0

    def _post(self, url, body, token=None, form=False):
        data = (urllib.parse.urlencode(body).encode() if form
                else json.dumps(body).encode())
        headers = {"Content-Type": "application/x-www-form-urlencoded" if form else "application/json"}
        if token:
            headers["Authorization"] = "Bearer " + token
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data=data, headers=headers),
                                        timeout=self.timeout) as response:
                return json.load(response)
        except urllib.error.HTTPError as exc:
            try:
                err = json.load(exc).get("error", {})
                message = err.get("message", str(err)) if isinstance(err, dict) else str(err)
            except (ValueError, AttributeError):
                message = "HTTP " + str(exc.code)
            raise ChessError(message) from exc
        except (urllib.error.URLError, TimeoutError, ValueError) as exc:
            raise ChessError("Network or response error") from exc

    def sign_in(self):
        if self.session and time.time() < self.expires - 60:
            return self.session["idToken"]
        if self.session is None:
            self.session = self.load() or {}
        refresh = self.session.get("refreshToken")
        if refresh:
            result = self._post("https://securetoken.googleapis.com/v1/token?key=" + API_KEY,
                                {"grant_type": "refresh_token", "refresh_token": refresh}, form=True)
            self.session = {"idToken": result["id_token"], "refreshToken": result["refresh_token"],
                            "uid": result["user_id"]}
        else:
            result = self._post("https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=" + API_KEY,
                                {"returnSecureToken": True})
            self.session = {"idToken": result["idToken"], "refreshToken": result["refreshToken"],
                            "uid": result["localId"]}
        self.expires = time.time() + int(result["expires_in"] if refresh else result["expiresIn"])
        self.save({"refreshToken": self.session["refreshToken"], "uid": self.session["uid"]})
        return self.session["idToken"]

    def request(self, action, **data):
        result = self._post(FUNCTION_URL, {"data": {**data, "action": action}}, self.sign_in())
        if "error" in result:
            raise ChessError(str(result["error"].get("message", "Request failed")))
        return result["result"]

    def game(self, game_id):
        return self.request("get", id=game_id)

    def move(self, game_id, source, target, promotion=None):
        move = {"from": source, "to": target}
        if promotion:
            move["promotion"] = promotion
        return self.request("move", id=game_id, move=move)
