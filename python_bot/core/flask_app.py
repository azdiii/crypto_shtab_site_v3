from flask import Flask
from flask_cors import CORS
from modules.crypto_coin.crypto_coin_route import crypto_bp
from modules.tron_scan.tron_scan_route import blockchain_bp
from modules.telegram_message.telegram_message_route import bot_bp

def build_app():
    app = Flask(__name__)
    CORS(app, resources={r"/*": {"origins": [
        "https://crypto-shtab.com",

        'http://127.0.0.1:5501',
        'http://localhost:5501',

        'http://127.0.0.1:5500',
        'http://localhost:5500'
    ]}})

    app.register_blueprint(crypto_bp, url_prefix='/crypto')
    app.register_blueprint(blockchain_bp, url_prefix='/tron')
    app.register_blueprint(bot_bp, url_prefix='/bot')


    return app

