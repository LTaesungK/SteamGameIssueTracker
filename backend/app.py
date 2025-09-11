import os
from datetime import datetime
from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_pymongo import PyMongo

app = Flask(__name__)


app.config["MONGO_URI"] = os.environ.get(
    "MONGO_URI",
    "mongodb+srv://willparkes99_db_user:elJZBEYkl6fhvMrs@cluster0.anvidp2.mongodb.net/issue-tracker"
)
FRONTEND_ORIGIN = os.environ.get("FRONTEND_ORIGIN", "http://localhost:5173")

mongo = PyMongo(app)

CORS(app, resources={r"/api/*": {"origins": [FRONTEND_ORIGIN]}}, supports_credentials=True)


@app.get("/api/health")
def health():
    try:
       
        mongo.cx.admin.command("ping")
        db_status = "ok"
    except Exception:
        db_status = "down"
    return jsonify({"status": "ok", "db": db_status})


@app.post("/api/report")
def report_bug():
    if not request.is_json:
        return jsonify({"error": "Expected application/json"}), 400

    data = request.get_json(silent=True) or {}
  
    required = ["title", "bugType", "description"]
    missing = [k for k in required if not data.get(k)]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

   
    doc = {
        "title": data.get("title", "").strip(),
        "bugType": data.get("bugType"),
        "description": data.get("description", "").strip(),
        "steam": {
            "id": data.get("id", ""),
            "displayName": data.get("displayName", "")
        },
        "date": data.get("date", datetime.utcnow().strftime("%Y-%m-%d"))
    }

    
    print("Incoming report:", doc)

    try:
        res = mongo.db.reports.insert_one(doc)
        return jsonify({"status": "Bug reported successfully", "id": str(res.inserted_id)}), 201
    except Exception as e:
        print("DB insert error:", e)
        return jsonify({"error": "Failed to save report"}), 500


@app.get("/api/reportlist")
def list_reports():
    try:
        reports = list(mongo.db.reports.find().sort("date", -1))
        for r in reports:
            r["_id"] = str(r["_id"])
        return jsonify(reports), 200
    except Exception as e:
        print("DB fetch error:", e)
        return jsonify({"error": "Failed to fetch reports"}), 500
    
if __name__ == "__main__":
    
    app.run(port=5000, debug=True)