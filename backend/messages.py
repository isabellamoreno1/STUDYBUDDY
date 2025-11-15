from flask import Blueprint, request, jsonify
from pymongo import MongoClient #library to connect to a MongoDB database
from dotenv import load_dotenv
import os
from datetime import datetime

#blueprint lets you group related routes

load_dotenv() #loads variables from .env

# lets the routes from message_board become active
message_board = Blueprint('messages', __name__)

# Connect to Mongo
client = MongoClient(os.getenv("MONGODB_URI"))
db = client.get_default_database() # gets the default database specified in the URI
messages = db["messages"] # gets the messages collection (table) where the messages are stored

# Get all messages
@message_board.get("/messages")
def get_messages():
    all_messages = list(messages.find({}, {"_id": 0})) #searches for all the messages
    return jsonify(all_messages)


#@message_board.get("/messages/<recipient>")
#def get_messages_for_user(recipient):
    # recipient is the logged-in user you want to see messages with
    user_email = request.args.get("email")  # sender's email from frontend
    all_messages = list(messages.find(
        {"$or": [
            {"email": user_email, "to": recipient},
            {"email": recipient, "to": user_email}
        ]},
        {"_id": 0}
    ))
    return jsonify(all_messages)

# Add new message
@message_board.post("/messages")
def add_messages():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid JSON"}), 400
    
    required = ["sender", "recipient", "message"]
    # Validation: to make sure the required fields are present
    for field in required:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400
    
    # Builds the message object
    msg = {
        "sender": data["sender"],
        "recipient": data["recipient"],
        "message": data["message"],
        "timestamp": datetime.utcnow().isoformat()
    }
    result = messages.insert_one(msg) # Stores the message into MongoDB
    msg["-id"] = str(result.inserted_id)
    return jsonify(msg), 201
