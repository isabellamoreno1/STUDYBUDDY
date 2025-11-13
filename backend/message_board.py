from flask import Blueprint, request, jsonify
from pymongo import MongoClient #library to connect to a MongoDB database
from dotenv import load_dotenv
import os

#blueprint lets you group related routes

load_dotenv() #loads variables from .env

# lets the routes from message_board become active
message_board = Blueprint('message_board', __name__)

# Connect to Mongo
client = MongoClient(os.getenv("MONGODB_URI"))
db = client.get_default_database() # gets the default database specified in the URI
messages = db["messages"] # gets the messages collection (table) where the messages are stored

# Get all messages
@message_board.get("/messages")
def get_messages():
    all_messages = list(messages.find({}, {"_id": 0})) #searches for all the messages
    return jsonify(all_messages)

# Add new message
@message_board.post("/messages")
def add_messages():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid JSON"}), 400
    
    # Validation: to make sure the required fields are present
    if "email" not in data or "message" not in data:
        return jsonify({"error": "Missing 'email' or 'message' in request body"}), 400
    
    # Builds the message object
    msg = {
        "email": data["email"],
        "message": data["message"]
    }
    messages.insert_one(msg) # Stores the message into MongoDB
    return jsonify({"message": "Message added"}), 201
