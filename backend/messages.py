from flask import Blueprint, request, jsonify
from pymongo import MongoClient #library to connect to a MongoDB database
from dotenv import load_dotenv
import os
from datetime import datetime, timezone

#blueprint lets you group related routes

load_dotenv() #loads variables from .env

# lets the routes from message_board become active (creates a blueprint for message routes)
message_board = Blueprint('messages', __name__)

# Connect to Mongo using URI in .env
client = MongoClient(os.getenv("MONGODB_URI"))
#db = client.get_default_database() # gets the default database specified in the URI
db = client["StudyBuddies"]
messages = db["messages"] # gets the messages collection (table) where the messages are stored
users_collection = db["users"]

# Get all messages
@message_board.get("/messages")
def get_messages():
    all_messages = list(messages.find({}, {"_id": 0}))
    return jsonify(all_messages) # Returns all messages in the database

# Get user information
@message_board.get("/users")
def get_users():
    all_users = list(db.users.find({}, {"_id": 0, "firstName": 1, "lastName": 1, "email": 1}))
    return jsonify(all_users) # Returns user info for a given email so later we can show their name on screen

# Getting number of unread messages
@message_board.get("/users/<string:email>/unread-count")
def get_unread_count(email):
    count = messages.count_documents({
        "recipient": email,
        "isRead": False
    })

    return jsonify({
        "email":email,
        "unReadCount": count,
        "hasUnread": count > 0,
    }), 200

@message_board.post("/messages/mark-read")
def mark_messages_read():
    data = request.get_json() or {}
    user_email = data.get("userEmail")
    other_email = data.get("otherEmail")

    if not user_email or not other_email:
        return jsonify({"error": "userEmail and otherEmail are required"}), 400

    # Mark messages FROM other_email TO user_email as read
    # Searching for the specific message in the DB and changing the isRead attribute
    result = messages.update_many(
        {
            "sender": other_email,
            "recipient": user_email,
            "isRead": False,
        },
        {"$set": {"isRead": True}},
    )

    print(
        f"[mark-read] user={user_email}, other={other_email}, modified={result.modified_count}"
    )

    return jsonify({"ok": True, "updated": result.modified_count}), 200


# Add new message
@message_board.post("/messages")
def add_messages():
    data = request.get_json()
    if not data:
        return jsonify({"error": "Invalid JSON"}), 400
    
    required = ["sender", "recipient", "message"]
    # Validate that all the required fields are present
    for field in required:
        if field not in data:
            return jsonify({"error": f"Missing field: {field}"}), 400
    
    # Creates the message object
    msg = {
        "sender": data["sender"], # email of the sender
        "recipient": data["recipient"], # email of the recipient
        "message": data["message"], # the text message
        "timestamp": datetime.now(timezone.utc).isoformat(), # stores the message time in universal UTC format
        "isRead": False, # default: user has not read the messages (implemented for notifications)
    }

    result = messages.insert_one(msg) # Stores the message into MongoDB
    msg["_id"] = str(result.inserted_id) # Adds a MongoDB ID to the message object
    msg.pop("_id", None) # Removes '_id before returning response, so that it is not exposed
    return jsonify(msg), 201
