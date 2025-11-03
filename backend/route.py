import os
from flask import Flask, request, jsonify
from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError
from dotenv import load_dotenv
from os import getenv
from flask_cors import CORS
from .userLogic.acct_info import User

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "http://localhost:3000"}})

load_dotenv()
MONGO_URI = getenv("MONGODB_URI", "mongodb://127.0.0.1:27017/studymate")

myclient = MongoClient(MONGO_URI)
mydb = myclient.get_default_database()
mydb.command("ping")
users_collection = mydb["users"]
users_collection.create_index("email", unique=True)

@app.get("/home")
def home():
    return "<p>This is where the home page will go </p>"

@app.post("/signup")
def sign_up():
    data = request.get_json(force=True) or {}
    try:
        doc = User.createUser(
            users_collection,
            firstName=data.get("firstName", ""),
            lastName=data.get("lastName", ""),
            email=data.get("email", ""),
            password=data.get("password", ""),
            major=data.get("major", ""),
            zodiac=data.get("zodiac"),
            mbti=data.get("mbti"),
        )
        user = dict(doc)
        user["id"] = str(user.pop("_id"))
        return jsonify(user), 201
    except DuplicateKeyError:
        return jsonify({"error": "Email already exists!"}), 400
    except ValueError as ve:
        return jsonify({"error": str(ve)}), 400

@app.post("/login")
def login():
    data = request.get_json(force=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    if not email or not password:
        return jsonify({"error": "Email and password are required."}), 400
    
    # Verify they are login in with a ucf email
    if not email.lower().endswith("@ucf.edu"):
        return jsonify({"error": "Please use your UCF email to log in."}), 400

    user = users_collection.find_one({"email": email})
    if not user:
        return jsonify({"error": "This email was not found. Please sign up first."}), 400
    if not User.verify_password(password, user.get("password_hash", "")):
        return jsonify({"error": "Wrong password. Please try again."}), 400

    return jsonify({
        "message": f"Login successful! Welcome back, {user['firstName']}!",
        "user": {
            "firstName": user["firstName"],
            "lastName": user["lastName"],
            "email": user["email"],
            "id": str(user["_id"]),
            "zodiac": user.get("zodiac"),
            "mbti": user.get("mbti"),
        }
    }), 200

if __name__ == "__main__":
    app.run(debug=True)
