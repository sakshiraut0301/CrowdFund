from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

# DATABASE CONNECTION
def get_db():
    conn = sqlite3.connect("database.db")
    conn.row_factory = sqlite3.Row
    return conn


# CREATE CAMPAIGN
@app.route("/create-campaign", methods=["POST"])
def create_campaign():

    data = request.json

    title = data.get("title")
    description = data.get("description")
    goal = data.get("goal")

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO campaigns (title, description, goal) VALUES (?, ?, ?)",
        (title, description, goal)
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "Campaign created"})


# GET CAMPAIGNS
@app.route("/campaigns", methods=["GET"])
def get_campaigns():

    conn = get_db()
    cursor = conn.cursor()

    campaigns = cursor.execute("SELECT * FROM campaigns").fetchall()

    result = []

    for c in campaigns:
        result.append({
            "id": c["id"],
            "title": c["title"],
            "description": c["description"],
            "goal": c["goal"]
        })

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)