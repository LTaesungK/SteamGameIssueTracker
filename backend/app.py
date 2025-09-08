from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_pymongo import PyMongo

app = Flask(__name__)

app.config["MONGO_URI"] = "mongodb+srv://willparkes99_db_user:elJZBEYkl6fhvMrs@cluster0.anvidp2.mongodb.net/"
mongo = PyMongo(app)

CORS(app, origins=["http://localhost:5173"],support_credentials=True)


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/report")
def report_bug():
    data = request.json
    print(data)
    return {"status": "Bug reported successfully"}, 201

if __name__ == "__main__":
    app.run(port=5000, debug=True)