from flask import Blueprint

from modules.telegram_message.telegram_message_service import lead_message

bot_bp = Blueprint("bot_bp", __name__)
@bot_bp.route("/send", methods=["POST"])
def send_to_bot():
    data = lead_message()
    print(data)
    return data