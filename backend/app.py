from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173"],support_credentials=True)

sampleBugs = [
    {"id": 1, "title": "UI flicker on hover", "severity": "MEDIUM"},
    {"id": 2, "title": "Crash on save", "severity": "HIGH"},
]

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/bugs")
def list_bugs():
    return jsonify(sampleBugs)

@app.post("/api/bugs")
def create_bug():
    data = request.get_json() or {}
    if "title" not in data:
        return {"error": "title required"}, 400
    new_id = (sampleBugs[-1]["id"] + 1) if sampleBugs else 1
    bug = {"id": new_id, "title": data["title"], "severity": data.get("severity", "LOW")}
    sampleBugs.append(bug)
    return bug, 201

if __name__ == "__main__":
    app.run(port=5000, debug=True)