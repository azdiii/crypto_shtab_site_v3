import json
import os
import requests
from dotenv import load_dotenv
from flask import request, jsonify

load_dotenv()

BOT_TOKEN = os.getenv("BOT_TOKEN")
print(BOT_TOKEN)
CHAT_ID = os.getenv("CHAT_ID")
# SECRET_KEY = os.getenv("SECRET_KEY")

url = f"https://api.telegram.org/bot{BOT_TOKEN}/sendMessage"

def lead_message():
    ip = request.headers.get('X-Forwarded-For', request.remote_addr).split(',')[0].strip()
    client_raw = request.form.get("clientData")
    try:
        client_data = json.loads(client_raw) if client_raw else {}
    except (ValueError, TypeError):
        client_data = {}
    user_agent = client_data.get("userAgent", "N/A")
    language = client_data.get("language", "N/A")
    timezone = client_data.get("timezone", "N/A")
    client_time = client_data.get("clientTime", "N/A")
    phone = request.form.get('phone')
    name = request.form.get('name')
    telegram = request.form.get('telegram')

    if not any([phone, name, telegram]):
        return jsonify(status="error", message="empty data"), 400
    text = f"📩 Новая заявка\n"
    if name: text += f"👤 Имя: {name}\n"
    if phone: text += f"📞 Телефон: {phone}\n"
    if telegram: text += f"💬 Telegram: {telegram}\n"

    text += f"""
    🌍 Информация о клиенте
    • IP: {ip}
    • Язык: {language}
    • Часовой пояс: {timezone}
    • Время клиента: {client_time}
    • User-Agent: {user_agent}
    """

    try:
        response = requests.post(url, data={"chat_id": CHAT_ID, "text": text}, timeout=10)
        if response.ok:
            return jsonify(success=True)
        else:
            print(f"TG Error: {response.text}")
            return jsonify(success=False, error="Telegram API error"), 502
    except requests.exceptions.RequestException as e:
        print(f"Connection Error: {e}")
        return jsonify(success=False, error="Could not connect to Telegram"), 503
