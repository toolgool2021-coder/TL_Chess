"""Firebase reader for TL Chess. Run network calls in a worker thread."""
import json
import time
import urllib.error
import urllib.parse
import urllib.request

PROJECT = "tl-chess"
API_KEY = "AIzaSyD-sM437iKLkppSH3LqoBIJk6sTsuTRWvI"


class ChessError(Exception):
    pass


def decode_value(value):
    for key in ("stringValue", "booleanValue", "timestampValue", "doubleValue"):
        if key in value:
            return value[key]
    if "integerValue" in value:
        return int(value["integerValue"])
    if "nullValue" in value:
        return None
    if "arrayValue" in value:
        return [decode_value(x) for x in value["arrayValue"].get("values", [])]
    if "mapValue" in value:
        return {k: decode_value(v) for k, v in value["mapValue"].get("fields", {}).items()}
    return None


class ChessClient:
    """load/save must use the plugin's secure storage for the refresh token."""
    def __init__(self, load, save, timeout=15):
        self.load, self.save, self.timeout = load, save, timeout
        self.token, self.expires, self.uid = None, 0, None

    def _http(self, url, data=None, token=None, form=False):
        headers = {}
        if token:
            headers["Authorization"] = "Bearer " + token
        if data is not None:
            headers["Content-Type"] = ("application/x-www-form-urlencoded" if form
                                       else "application/json")
            data = (urllib.parse.urlencode(data) if form else json.dumps(data)).encode()
        try:
            with urllib.request.urlopen(urllib.request.Request(url, data, headers),
                                        timeout=self.timeout) as response:
                return json.load(response)
        except urllib.error.HTTPError as exc:
            raise ChessError("Firebase request failed (HTTP %s)" % exc.code) from exc
        except (urllib.error.URLError, TimeoutError, ValueError) as exc:
            raise ChessError("Firebase connection failed") from exc

    def login(self, email, password, register=False):
        action = "signUp" if register else "signInWithPassword"
        result = self._http("https://identitytoolkit.googleapis.com/v1/accounts:"
                            + action + "?key=" + API_KEY,
                            {"email": email, "password": password, "returnSecureToken": True})
        self._session(result["idToken"], result["refreshToken"], result["localId"], result["expiresIn"])

    def _session(self, token, refresh, uid, expires):
        self.token, self.uid = token, uid
        self.expires = time.time() + int(expires) - 60
        self.save(refresh)

    def _auth(self):
        if self.token and time.time() < self.expires:
            return self.token
        refresh = self.load()
        if not refresh:
            raise ChessError("Sign in first")
        result = self._http("https://securetoken.googleapis.com/v1/token?key=" + API_KEY,
                            {"grant_type": "refresh_token", "refresh_token": refresh}, form=True)
        self._session(result["id_token"], result["refresh_token"], result["user_id"], result["expires_in"])
        return self.token

    def document(self, collection, identifier):
        if collection not in ("profiles", "games") or not identifier or "/" in identifier:
            raise ValueError("Invalid document")
        url = ("https://firestore.googleapis.com/v1/projects/" + PROJECT
               + "/databases/(default)/documents/" + collection + "/"
               + urllib.parse.quote(identifier, safe=""))
        result = self._http(url, token=self._auth())
        return {k: decode_value(v) for k, v in result.get("fields", {}).items()}

    def profile(self):
        self._auth()
        return self.document("profiles", self.uid)

    def game(self, game_id):
        return self.document("games", game_id)

    def open_game_url(self, game_id, origin="https://chess.toolgool.site"):
        return origin.rstrip("/") + "/?game=" + urllib.parse.quote(game_id, safe="")

    def logout(self):
        self.token, self.uid, self.expires = None, None, 0
        self.save(None)
