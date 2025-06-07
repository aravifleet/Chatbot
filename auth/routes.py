from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from db.db import users_collection
import uuid

auth_bp = Blueprint("auth", __name__)


@auth_bp.route("/auth/register", methods=["POST"])
def register():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    if users_collection.find_one({"username": username}):
        return jsonify({"success": False, "message": "User already exists"})

    user_id = str(uuid.uuid4())
    hashed_password = generate_password_hash(password)

    users_collection.insert_one(
        {"user_id": user_id, "username": username, "password": hashed_password}
    )

    return jsonify({"success": True, "user_id": user_id})


@auth_bp.route("/auth/login", methods=["POST"])
def login():
    data = request.json
    username = data.get("username")
    password = data.get("password")

    user = users_collection.find_one({"username": username})
    if user and check_password_hash(user["password"], password):
        return jsonify({"success": True, "user_id": user["user_id"]})
    return jsonify({"success": False, "message": "Invalid credentials"})
