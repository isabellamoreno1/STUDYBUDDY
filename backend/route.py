
import os
import sys
from flask import Flask, request, jsonify
from userLogic.accountInformation import User
from pymongo.errors import DuplicateKeyError
from pymongo import MongoClient


# MongoDB 
myclient = MongoClient("mongodb://localhost:27017/")

mydb = myclient["gwcProject"]

users_collection = mydb["users"]


# ASK: have to extend from the frontend file to link into the backend

app = Flask(__name__)


#Home page
@app.route("/home")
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
    
    # Get info of the user
    try:

        user = User.createUser(
            users_collection,
            firstName=data["firstName"],
            lastName=data["lastName"],
            email=data["email"],
            password_hash=data["password"],
        )
        # Dont want to return the password or Id
        user.pop("password_hash", None)
        user["id"] = str(user.pop("_id"))
        return jsonify(user), 201


#error checking,
    # if the email already exists, prompt to login
    except DuplicateKeyError:
        return jsonify({"error": "Email already exists!"}, 400)


if __name__ == '__main__':
    app.run(debug= True)

