# Подключение плагина

`chess_client.py` читает профиль и партии через Firebase Auth и Firestore REST. Сетевые вызовы выполняй в рабочем потоке. Передай функции чтения и сохранения refresh token в защищённом хранилище приложения. Пароль не сохраняется.

```python
client = ChessClient(load_secure_token, save_secure_token)
client.login(email, password)  # при первом входе
profile = client.profile()
game = client.game(game_id)
url = client.open_game_url(game_id)
```

Для регистрации передай `register=True`. После регистрации профиль создаётся при первом входе на сайт. Для игры открывай ссылку в браузере. Плагин не имеет права записывать ходы или менять рейтинг напрямую. Выход удаляет локальный токен. Для обновления доски опрашивай игру раз в 5 секунд, пока экран открыт.
