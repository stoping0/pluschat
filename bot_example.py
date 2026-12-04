# Пример бота для PlusChat на Python.
# Нужен пакет requests:  pip install requests
#
# Как получить токен:
#   1. Откройте чат с ботом PlusBots в PlusChat.
#   2. Отправьте /create, затем имя и username бота.
#   3. PlusBots пришлёт токен — вставьте его ниже.
# Запустите скрипт на своём компьютере или сервере — и бот оживёт.

import time
import requests

TOKEN = "ВСТАВЬТЕ_ТОКЕН_СЮДА"
API = "https://pluschat.ydanyaroblox638.workers.dev"

since = 0

while True:
    try:
        r = requests.get(
            API + "/api/bot/" + TOKEN + "/updates",
            params={"since": since},
            timeout=30,
        )
        data = r.json()
    except Exception as e:
        print("Ошибка обновлений:", e)
        time.sleep(5)
        continue

    for u in data.get("updates", []):
        since = max(since, u["created_at"])
        text = (u["text"] or "").strip()

        if text == "/start":
            reply = "Привет! Я бот. Напиши /help."
        elif text == "/help":
            reply = "Я умею отвечать на сообщения. Попробуй написать что-нибудь!"
        else:
            reply = "Вы написали: " + text

        try:
            requests.post(
                API + "/api/bot/" + TOKEN + "/send",
                json={"user_id": u["sender_id"], "text": reply},
                timeout=15,
            )
        except Exception as e:
            print("Ошибка отправки:", e)

    time.sleep(2)
