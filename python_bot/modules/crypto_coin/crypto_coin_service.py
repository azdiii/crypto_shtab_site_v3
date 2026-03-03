import requests

def get_crypto_from_coinlore():
    crypto_ids = {
        "btc": 90,
        "eth": 80,
        "usdt": 518,
        "bnb": 2710,
        "xrp": 58,
        "sol": 48543,
        "trx": 2713,
        "doge": 2,
        "avax": 44883
    }
    ids = ",".join(str(v) for v in crypto_ids.values())
    try:
        response = requests.get(
            f"https://api.coinlore.net/api/ticker/?id={ids}"
        )
        response.raise_for_status()
        data = response.json()
        filtered_data = [
            {
                "id": coin["id"],
                "symbol": coin["symbol"],
                "name": coin["name"],
                "priceUsd": coin["price_usd"],
                "change": coin["percent_change_24h"]
            }
            for coin in data
        ]
        return filtered_data
    except Exception as e:
        print("Error fetching crypto:", e)
        return []