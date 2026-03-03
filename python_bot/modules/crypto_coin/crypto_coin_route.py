from flask import Blueprint, jsonify

from modules.crypto_coin.crypto_coin_service import get_crypto_from_coinlore

crypto_bp = Blueprint("crypto", __name__)
@crypto_bp.route("/crypto-coins", methods=["GET"])
def get_prices():
    popular_crypto = get_crypto_from_coinlore()
    print (popular_crypto)
    return jsonify({"cryptoCoins": popular_crypto})