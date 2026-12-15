"""TL Chess server adapter. Call from a worker thread.
load() returns a saved token or None. save(token) must use secure app storage.
"""
import json
import urllib.error
import urllib.parse
import urllib.request


class ChessError(Exception):
    pass


class ChessClient:
    def __init__(self, origin, load, save, timeout=15):
        url = urllib.parse.urlsplit(origin)
        if url.scheme != "https" and not (url.scheme == "http" and url.hostname in ("localhost", "127.0.0.1")):
            raise ValueError("Use an HTTPS server origin")
        if url.path not in ("", "/") or url.query or url.fragment or url.username:
            raise ValueError("Expected server origin")
        self.origin = origin.rstrip("/")
        self.load, self.save, self.timeout = load, save, timeout
        self.token = None

    def _post(self, path, data, token=None):
        headers = {"Content-Type": "application/json"}
        if token:
            headers["Authorization"] = "Bearer " + token
        req = urllib.request.Request(self.origin + path, json.dumps(data).encode(), headers)
        try:
            with urllib.request.urlopen(req, timeout=self.timeout) as response:
                return json.load(response)
        except urllib.error.HTTPError as exc:
            try:
                message = json.load(exc).get("error", "Request failed")
            except (ValueError, AttributeError):
                message = "HTTP " + str(exc.code)
            raise ChessError(message) from exc
        except (urllib.error.URLError, TimeoutError, ValueError) as exc:
            raise ChessError("Connection failed") from exc

    def sign_in(self):
        if self.token:
            return self.token
        token = self.load()
        if token:
            self.token = token
        else:
            self.token = self._post("/api/session", {"client": "plugin"})["token"]
            self.save(self.token)
        return self.token

    def request(self, action, **data):
        return self._post("/api/chess", {**data, "action": action}, self.sign_in())

    def game(self, game_id):
        return self.request("get", id=game_id)

    def move(self, game_id, source, target, promotion=None):
        move = {"from": source, "to": target}
        if promotion:
            move["promotion"] = promotion
        return self.request("move", id=game_id, move=move)
