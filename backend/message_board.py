from flask import Blueprint, request, jsonify
from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

message_board = Blueprint('message_board', __name__)

# Connect to Mongo
client = MongoClient(os.getenv("MONGODB_URI"))
db = client.get_default_database()
messages = db["messages"]

# Get all messages
@message_board.get("/messages")
def get_messages():
    all_messages = list(messages.find({}, {"_id": 0}))
    return jsonify(all_messages)

# Add new message
@message_board.post("/messages")
def add_messages():
    data = request.get_json()
    msg = {
        "from": data["from"],
        "to": data["to"],
        "text": data["text"]
    }
    messages.insert_one(msg)
    return jsonify({"message": "Message added"}), 201
