import requests
import time


def tron_scan_transactions():
    transactions_array = []
    start_offset = 0
    BASE_URL = "https://apilist.tronscanapi.com"
    while len(transactions_array) < 10:
        params = {
            "sort": "-timestamp",
            "limit": 50,
            "start": start_offset
        }
        try:
            response = requests.get(BASE_URL, params=params, timeout=10)
            if not response.ok:
                break
            data = response.json()
            transactions = data.get('data', [])
            if not transactions:
                break
            for tx in transactions:
                if len(transactions_array) >= 10:
                    break
                if tx.get("contractType") == 1:
                    amount = int(tx.get("amount", 0)) / 1_000_000
                    if 1 < amount < 100:
                        transactions_array.append({
                            "hash": tx["hash"],
                            "amount": f"{amount:.2f} TRX"
                        })
                elif tx.get("contractType") == 31:
                    token_info = tx.get("tokenTransferInfo")
                    if token_info and token_info.get("symbol") == "USDT":
                        amount = int(token_info.get("amount_str", 0)) / 1_000_000
                        if 1 < amount < 100:
                            transactions_array.append({
                                "hash": tx["hash"],
                                "amount": f"{amount:.2f} USDT"
                            })
            start_offset += 50
            time.sleep(0.5)
        except Exception as e:
            print(f"Fetch Error: {e}")
            break
    return transactions_array