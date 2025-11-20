import os
from os import getenv
from dotenv import load_dotenv

from flask import Flask, request, jsonify
from flask_cors import CORS, cross_origin
from flask_jwt_extended import create_access_token, JWTManager

from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError
from bson import ObjectId

from userLogic.acct_info import User
from matching import rank_candidates
from messages import message_board  # (unused here, but kept since you import it)

# ---------- setup ----------
load_dotenv()

app = Flask(__name__)
app.config["JWT_SECRET_KEY"] = getenv("JWT_SECRET_KEY", "dev-change-me")
jwt = JWTManager(app)
app.register_blueprint(message_board)

# Be explicit about your Next.js origin and allow credentials if needed later
CORS(
    app,
    resources={r"/*": {"origins": ["http://localhost:3000", "http://127.0.0.1:3000"]}},
    supports_credentials=True,
)

# Mongo
MONGO_URI = getenv("MONGODB_URI")  # set in .env
myclient = MongoClient(MONGO_URI)
mydb = myclient["StudyBuddies"]
mydb.command("ping")
users_collection = mydb["users"]
users_collection.create_index("email", unique=True)

# ---------- routes ----------
@app.get("/")
def home():
    return "<p>This is where the home page will go</p>"

# Sign up
@app.route("/sign_up", methods=["POST", "OPTIONS"])
@cross_origin(origins=["http://localhost:3000"])
def sign_up():
    if request.method == "OPTIONS":
        return ("", 204)

    data = request.get_json(force=True) or {}

    email = data.get("email")
    if not email or not email.lower().endswith("@ucf.edu"):
        return jsonify({"error": "You must use a UCF email to sign up."}), 400

    try:
        user = User.createUser(
            users_collection,
            firstName=data["firstName"],
            lastName=data["lastName"],
            email=data["email"],
            password=data["password"],
        )
        user.pop("password_hash", None)
        user_id = str(user.pop("_id"))
        user["id"] = user_id

        access_token = create_access_token(identity=user_id)

        return jsonify({**user, "token": access_token}), 201

    except DuplicateKeyError:
        return jsonify({"error": "Email already exists!"}), 400
    except ValueError as ve:
        return jsonify({"error": str(ve)}), 400

# Login
@app.route("/login", methods=["POST", "OPTIONS"])
@cross_origin(origins=["http://localhost:3000"])
def login():
    if request.method == "OPTIONS":
        return ("", 204)

    data = request.get_json(force=True) or {}
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Email and password are required."}), 400
    if not email.lower().endswith("@ucf.edu"):
        return jsonify({"error": "Please use your UCF email to log in."}), 400

    user = users_collection.find_one({"email": email})
    if not user:
        return jsonify({"error": "This email was not found. Please sign up first."}), 400
    if not User.verify_password(password, user["password_hash"]):
        return jsonify({"error": "Wrong password. Please try again."}), 400

    access_token = create_access_token(identity=str(user["_id"]))
    return jsonify({
        "message": f"Login successful! Welcome back, {user['firstName']}!",
        "token": access_token,
        "user": {
            "firstName": user["firstName"],
            "lastName": user["lastName"],
            "email": user["email"],
            "id": str(user["_id"]),
        },
    }), 200

# Test DB
@app.route("/test-db")
def test_db():
    try:
        mydb.command("ping")
        return jsonify({"message": "Successfully connected to MongoDB!"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# ===== NEW ENDPOINT: Update user profile (firstName, lastName) =====
@app.route("/update-profile", methods=["POST", "OPTIONS"])
@cross_origin(origins=["http://localhost:3000"])
def update_profile():
    if request.method == "OPTIONS":
        return ("", 204)

    data = request.get_json(force=True) or {}
    user_id = data.get("userId")
    
    if not user_id:
        return jsonify({"error": "User ID is required"}), 400

    update = {}
    if "firstName" in data:
        update["firstName"] = data["firstName"]
    if "lastName" in data:
        update["lastName"] = data["lastName"]
    if "email" in data:
        update["email"] = data["email"]

    if not update:
        return jsonify({"error": "Nothing to update"}), 400

    try:
        users_collection.update_one(
            {"_id": ObjectId(user_id)}, 
            {"$set": update}
        )
        return jsonify({"message": "Profile updated successfully!"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Update major
@app.route("/update-major", methods=["POST", "OPTIONS"])
@cross_origin(origins=["http://localhost:3000"])
def update_major():
    if request.method == "OPTIONS":
        return ("", 204)

    data = request.get_json(force=True) or {}
    user_id = data.get("userId")
    major = data.get("major")

    if not user_id or not major:
        return jsonify({"error": "User ID and major are required."}), 400

    users_collection.update_one({"_id": ObjectId(user_id)}, {"$set": {"major": major}})
    return jsonify({"message": "Major updated successfully!"}), 200

# Update classes
@app.route("/update-classes", methods=["POST", "OPTIONS"])
@cross_origin(origins=["http://localhost:3000"])
def update_classes():
    if request.method == "OPTIONS":
        return ("", 204)

    data = request.get_json(force=True) or {}
    user_id = data.get("userId")
    classes = data.get("classes")

    if not user_id or not classes:
        return jsonify({"error": "User ID and classes are required."}), 400

    users_collection.update_one({"_id": ObjectId(user_id)}, {"$set": {"classes": classes}})
    return jsonify({"message": "Classes updated successfully!"}), 200

# ===== UPDATED: Update preferences (study_methods / collab / environment / zodiac / mbti) =====
@app.route("/update-preferences", methods=["POST", "OPTIONS"])
@cross_origin(origins=["http://localhost:3000"])
def update_preferences():
    if request.method == "OPTIONS":
        return ("", 204)

    data = request.get_json(force=True) or {}
    user_id = data.get("userId")
    if not user_id:
        return jsonify({"error": "User ID required"}), 400

    update = {}
    if isinstance(data.get("study_methods"), list):
        update["study_methods"] = data["study_methods"]
    if isinstance(data.get("collab"), list):
        update["collab"] = data["collab"]
    if isinstance(data.get("environment"), list):
        update["environment"] = data["environment"]
    
    # ===== NEW: Handle zodiac and mbti =====
    if "zodiac" in data:
        update["zodiac"] = data["zodiac"]
    if "mbti" in data:
        update["mbti"] = data["mbti"]

    if not update:
        return jsonify({"error": "Nothing to update"}), 400

    users_collection.update_one({"_id": ObjectId(user_id)}, {"$set": update})
    return jsonify({"message": "Preferences updated"}), 200

# get-matches
@app.route("/get-matches", methods=["GET", "OPTIONS"])
def get_matches():
    if request.method == "OPTIONS":
        return ("", 204)

    user_id = request.args.get("userId")
    if not user_id:
        return jsonify({"error": "User ID is required"}), 400

    try:
        current_user = users_collection.find_one({"_id": ObjectId(user_id)})
        if not current_user:
            return jsonify({"error": "User not found"}), 404

        # everyone else; scoring handles major/classes/methods/environment
        potential = list(users_collection.find({"_id": {"$ne": ObjectId(user_id)}}))

        me = {
            "id": str(current_user["_id"]),
            "major": current_user.get("major", ""),
            "classes": current_user.get("classes", []),
            "study_methods": current_user.get("study_methods", []),
            "environment": current_user.get("environment", []),
        }

        candidates = [{
            "id": str(u["_id"]),
            "firstName": u.get("firstName", ""),
            "lastName": u.get("lastName", ""),
            "email": u.get("email", ""),
            "major": u.get("major", ""),
            "classes": u.get("classes", []),
            "study_methods": u.get("study_methods", []),
            "environment": u.get("environment", []),
            "zodiac": u.get("zodiac", ""),
            "mbti": u.get("mbti", ""),
        } for u in potential]

        ranked = rank_candidates(me, candidates, limit=50)

        matches = []
        for s in ranked:
            ui = next((c for c in candidates if c["id"] == s["user_id"]), None)
            if ui:
                matches.append({
                    "name": f"{ui['firstName']} {ui['lastName']}".strip(),
                    "email": ui["email"],
                    "major": ui["major"],
                    "study_methods": ui.get("study_methods", []),
                    "environment": ui.get("environment", []),
                    "zodiac": ui.get("zodiac", ""),
                    "mbti": ui.get("mbti", ""),
                    "similarities": s["similarities"],  # count only
                })

        return jsonify(matches), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    
#get-user (for the dashboard)
@app.route("/user/<string:user_id>", methods=["GET"])
def get_user(user_id):
    try: 
        user = users_collection.find_one({"_id": ObjectId(user_id)})
        if not user:
            return jsonify({"Error": "user not found"}), 404
        
        # ===== KEY FIX: Handle both camelCase and lowercase field names =====
        # This ensures backward compatibility with existing database records that may have
        # either field naming convention, while always returning data in camelCase format
        firstName = user.get("firstName") or user.get("firstname", "")
        lastName = user.get("lastName") or user.get("lastname", "")
        
        return jsonify({
            "_id": str(user["_id"]),
            "firstName": firstName,
            "lastName": lastName,
            "email": user["email"],
            "major": user.get("major", ""),
            "classes": user.get("classes", []),
            "study_methods": user.get("study_methods", []),
            "environment": user.get("environment", []),
            "zodiac": user.get("zodiac", ""),  # ===== NEW =====
            "mbti": user.get("mbti", ""),      # ===== NEW =====
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Get all users (for messages page)
# ===== ALSO FIXED: Applied same field name handling here =====
@app.route("/users", methods=["GET", "OPTIONS"])
@cross_origin(origins=["http://localhost:3000", "http://127.0.0.1:3000"])
def get_all_users():
    if request.method == "OPTIONS":
        return ("", 204)
    
    try:
        users = list(users_collection.find({}, {"password_hash": 0}))  # Exclude password_hash
        users_list = [
            {
                "firstName": user.get("firstName", "") or user.get("firstname", ""),
                "lastName": user.get("lastName", "") or user.get("lastname", ""),
                "email": user.get("email", ""),
            }
            for user in users
        ]
        return jsonify(users_list), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ---------- main ----------
if __name__ == "__main__":
    app.run(debug=True, port=5000)