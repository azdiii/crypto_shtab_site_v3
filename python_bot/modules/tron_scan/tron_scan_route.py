from flask import Blueprint, jsonify
from modules.tron_scan.tron_scan_service import tron_scan_transactions

blockchain_bp = Blueprint("tron", __name__)
@blockchain_bp.route('/get-data-tron-scan', methods=['GET'])
def get_data_tron():
    transactions_array = tron_scan_transactions()
    print(transactions_array)
    return jsonify(transactions_array)