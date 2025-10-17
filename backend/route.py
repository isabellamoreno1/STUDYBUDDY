
import os
import sys
import fastapi
from flask import Flask
from userLogic.accountInformation import User
import pymongo
from pymongo import MongoClient

# MongoDB 
myclient = pymongo.MongoClient("mongodb://localhost:27017/")

mydb = myclient["gwcProject"]

collection = mydb["users"]


# ASK: have to extend from the frontend file to link into the backend

app = Flask(__name__)
app = fastapi()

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
    # Get first name of the user
    # Get last name of the user 
    # Get password of the user 


    #error checking,
        # if the email already exists, prompt to login
        # if no first name 
        # if no last name
        # if password does not have a certain length

        
    return "<p>Sign up Page</p>"

if __name__ == '__main__':
    app.run(debug= True)

