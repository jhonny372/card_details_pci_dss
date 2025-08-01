from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.middleware.proxy_fix import ProxyFix

app = Flask(__name__)
CORS(app, origins=["http://localhost:5174"], supports_credentials=True)
app.wsgi_app = ProxyFix(app.wsgi_app)

cards = [
    {
        "cardholderName": "John Doe",
        "maskedPan": "**** **** **** 4242",
        "expiry": "12/26",
    }
]

@app.route('/cards', methods=['POST'])
def save_card():
    data = request.get_json()
    cardholderName = data.get('cardholderName')
    pan = data.get('pan')
    expiry = data.get('expiry')
    cvv = data.get('cvv')
    if not all([cardholderName, pan, expiry, cvv]):
        return jsonify({"message": "Missing required fields"}), 400
    maskedPan = f"**** **** **** {pan[-4:]}"
    cards.append({"cardholderName": cardholderName, "maskedPan": maskedPan, "expiry": expiry})
    print("Received card:", {"cardholderName": cardholderName, "maskedPan": maskedPan, "expiry": expiry})
    return jsonify({"message": "Card saved successfully"}), 200

@app.route('/cards', methods=['GET'])
def list_cards():
    return jsonify(cards)

if __name__ == '__main__':
    app.run(port=3001)
