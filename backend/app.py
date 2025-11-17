import os
from flask import Flask, request, jsonify
from pymongo import MongoClient
from pymongo.errors import DuplicateKeyError
from pymongo import MongoClient
from flask_jwt_extended import create_access_token, JWTManager
from bson import ObjectId
from dotenv import load_dotenv
from os import getenv
from flask_cors import CORS
from userLogic.acct_info import User
from messages import message_board



"""
Hardcoding Database Address in Python risks:

- Secrets in code/Git (usernames/passwords in the repo)
- Merge conflicts (everyone editing the same line)
- Brittle deploys (must change code per environment)
- Accidental prod/dev mix-ups

Using .env moves that one changing value out of code 
so the same code runs everywhere; only the .env line differs.
"""
from os import getenv # allows access to environment variables
# ASK: have to extend from the frontend file to link into the backend

load_dotenv()
app = Flask(__name__)

<<<<<<< Updated upstream
CORS(app, resources={r"/*": {"origins": "*"}})

app.register_blueprint(message_board)

# Add a secret key for JWT tokens
app.config["JWT_SECRET_KEY"] = "your-secret-key"

app.config["JWT_SECRET_KEY"] = os.getenv("JWT_SECRET_KEY", "dev-secret-key")  

# Initialize the JWT Manager
jwt = JWTManager(app)


MONGO_URI = os.getenv("MONGODB_URI")
# Checking connection to the database
if not MONGO_URI:
    raise RuntimeError("MONGO_URI missing")
print(MONGO_URI)

# Connect to MongoDB
myclient = MongoClient(MONGO_URI)

# Choosing the Db
mydb = myclient["StudyBuddies"]  # explicitly pick the DB you want
=======
load_dotenv()
try: 
    #MONGO_URI = getenv("MONGODB_URI", "mongodb://127.0.0.1:27017/StudyBuddies")
    MONGO_URI = getenv("MONGODB_URI")
    myclient = MongoClient(MONGO_URI)
    mydb = myclient["StudyBuddies"]  # explicitly pick the DB you want
except:
    import traceback
    print(traceback.print_exc())
>>>>>>> Stashed changes


mydb.command("ping")
users_collection = mydb["users"]
users_collection.create_index("email", unique=True)

@app.get("/")
def home():
    return "<p>This is where the home page will go </p>"

#Sign up / Creating account page
@app.route("/sign_up", methods=["POST"])
def signUp():

    # Getting the data from the Frontend
    data = request.get_json(force=True) or {}

    # Verify they are signing up with a ucf email
    email = data.get("email")
    if not email or not email.lower().endswith("@ucf.edu"):
        return jsonify({"error": "You must use a UCF email to sign up."}), 400
    
    # Get info of the user to put in the DB
    try:
        user = User.createUser(
            users_collection,
            firstName=data["firstName"],
            lastName=data["lastName"],
            email=data["email"],
            password=data["password"],
        )
        # Dont want to return the password or Id
        user.pop("password_hash", None)
        user["id"] = str(user.pop("_id"))
<<<<<<< Updated upstream

        return jsonify({"message":"User was created successfully!", "user": user}), 201
=======
        return jsonify(user), 201
>>>>>>> Stashed changes
    except DuplicateKeyError:
        return jsonify({"error": "Email already exists!"}), 400
    except ValueError as ve:
        return jsonify({"error": str(ve)}), 400
    
@app.post("/login")
def login():
    # Get JSON data from React frontend (as a dictionary)
    data = request.get_json(force = True) or {}

    # Extract email and password from the data
    email = data.get("email") # If "email" is missing it will return none
    password = data.get("password")

    if not email or not password:
        # Jsonify turns the python language into something the frontend will understand
        return jsonify({"error": "Email and password are required."}), 400
    
    # Verify they are login in with a ucf email
    if not email.lower().endswith("@ucf.edu"):
        return jsonify({"error": "Please use your UCF email to log in."}), 400

    # Finds user in data base (MongoDB)
    user = users_collection.find_one({"email" : email})

    # Email not found
    if not user:
        return jsonify({"error": "This email was not found. Please sign up first."}), 400
    
    # Wrong password
    if not User.verify_password(password, user["password_hash"]):
        return jsonify({"error": "Wrong password. Please try again."}), 400
        
    # Generate JWT token for frontend to use to authenticate the user in future requests
    access_token = create_access_token(identity = str(user["_id"]))
    
    # Login successful
    # Return user info so that the frontend (React) can personalized the UI, and store user data in local Storage to avoid making extra requests to backend for basic user info
    return jsonify({"message": f"Login successful! Welcome back, {user['firstName']}!",
                    "token": access_token,
                    "user": {
                        "firstName": user["firstName"],
                        "lastName": user["lastName"],
                        "email": user["email"],
                        "id": str(user["_id"])
                    }}), 200

#testing mongo
@app.route("/test-db")
def test_db():
    try:
        # Try to ping the database
        mydb.command("ping")
        return jsonify({"message": "Successfully connected to MongoDB!"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == '__main__':
    app.run(debug= True, port=5000)

