import os

from core.flask_app import build_app
from dotenv import load_dotenv
load_dotenv()

port = int(os.getenv("PORT"))|5000

if __name__ == "__main__":
    app = build_app()
    app.run(host='0.0.0.0', port=port)