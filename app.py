from flask import Flask, render_template, request, jsonify
from Coin_change import coin_change

app = Flask(__name__)

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/calculate", methods=["POST"])
def calculate():
    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({"error": "Invalid request."}), 400

    coins = data.get("coins")
    amount = data.get("amount")

    #Validate inputs

    if not isinstance(coins, list) or not coins:
        return jsonify({"error": "Please enter valid coins."}), 400

    if any(type(c) is not int or c <= 0 for c in coins):
        return jsonify({"error": "Coins must be positive integers."}), 400

    if type(amount) is not int or amount < 0:
        return jsonify({"error": "Amount must be a non-negative integer."}), 400

    # Run the algorithm
    minimum, selected, dp_table = coin_change(coins, amount)

    dp_table = [
        value if value != float('inf') else None
        for value in dp_table
    ]
    if minimum == -1:
        return jsonify({
            "success": False,
            "message": "This amount cannot be made with the given coins.",
            "dp_table": dp_table
        })

    return jsonify({
        "success": True,
        "minimum_coins": minimum,
        "selected_coins": selected,
        "dp_table": dp_table
    })

if __name__ == "__main__":
    app.run(debug=True, port=5002)