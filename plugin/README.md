# Подключение плагина

`chess_client.py` подключается к серверу TL Chess по HTTPS. Передайте адрес сервера, функции `load()` и `save(token)` для защищённого хранения токена. Вызывайте сетевые методы в рабочем потоке.

```python
client = ChessClient("https://chess.example.org", load, save)
room = client.request("create", public=False)
game = client.game(room["id"])
```

Доступны действия `profile`, `create`, `lobby`, `join`, `get`, `move`, `resign` и `timeout`. Для обновления доски опрашивайте `game` каждые 3–5 секунд, пока партия открыта. Не выводите токен в логи или чаты. При истечении сессии сервер вернёт ошибку 401. Новый гостевой вход создаст новый профиль.
