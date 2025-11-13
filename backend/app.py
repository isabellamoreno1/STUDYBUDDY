import os
<<<<<<< HEAD:backend/route.py
import sys
from flask import Flask, request, jsonify
from userLogic.acct_info import User
=======
from flask import Flask, request, jsonify
from pymongo import MongoClient
>>>>>>> b438d2ad98325963f9b73d6282ec21c6d3b0a9a5:backend/app.py
from pymongo.errors import DuplicateKeyError
from pymongo import MongoClient
from flask_jwt_extended import create_access_token
from bson import ObjectId
from dotenv import load_dotenv
<<<<<<< HEAD:backend/route.py
from message_board import message_board
=======
from os import getenv
from flask_cors import CORS
from backend.userLogic.acct_info import User
>>>>>>> b438d2ad98325963f9b73d6282ec21c6d3b0a9a5:backend/app.py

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

load_dotenv()   # reads .env file so getenv() can see MONGODB_URI
#MONGO_URI = getenv("MONGODB_URI", "mongodb://127.0.0.1:27017/studymate")
MONGO_URI = getenv("MONGODB_URI")
print(MONGO_URI)
print("ffd")

# MongoDB 
myclient = MongoClient(MONGO_URI)
mydb = myclient.get_default_database()  # uses DB name from your URI
#mydb = myclient["gwcProject"]
##mydb.command("ping")  # simple DB reachability check


users_collection = mydb["users"]


# ASK: have to extend from the frontend file to link into the backend

app = Flask(__name__)

<<<<<<< HEAD:backend/route.py
# recognize the routes in message_board
app.register_blueprint(message_board)

#Home page
@app.route("/home")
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


mydb.command("ping")
users_collection = mydb["users"]
users_collection.create_index("email", unique=True)

@app.get("/")
>>>>>>> b438d2ad98325963f9b73d6282ec21c6d3b0a9a5:backend/app.py
def home():
    return "<p>This is where the home page will go </p>"

#Sign up / Creating account page
@app.get("/signup")
def signUp_Button():
    return "<p>Sign up Page</p>"

@app.post("/signup")
def signUp():

    # Getting the data from the Frontend
    data = request.get_json(force=True) or {}
    
    # Verify they are signing up with a ucf email
    email = data.get("email")
    if not email or not email.lower().endswith("@ucf.edu"):
        return jsonify({"error": "You must use a UCF email to sign up."}), 400
    
    # Get info of the user
    try:

        user = User.createUser(
            users_collection,
            firstName=data["firstName"],
            lastName=data["lastName"],
            email=data["email"],
            major=data["major"],
            horo_sign=data["horo_sign"],
            password_hash=data["password"],
        )
        # Dont want to return the password or Id
        user.pop("password_hash", None)
        user["id"] = str(user.pop("_id"))
        return jsonify(user), 201
<<<<<<< HEAD:backend/route.py


#error checking,
    # if the email already exists, prompt to login
    except DuplicateKeyError:
        return jsonify({"error": "Email already exists!"}, 400)

# Log in
@app.get("/login")
def login_page():
    return "<p>Login Form.</p>" # Displayed by React
=======
    except DuplicateKeyError:
        return jsonify({"error": "Email already exists!"}), 400
    except ValueError as ve:
        return jsonify({"error": str(ve)}), 400
>>>>>>> b438d2ad98325963f9b73d6282ec21c6d3b0a9a5:backend/app.py
    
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
    app.run(debug= True)

