# auth/models.py

from flask import request
from werkzeug.security import generate_password_hash, check_password_hash
from datetime import datetime, timedelta


def register_user(_, mongo):
    """
    Expects JSON { "username": "...", "password": "...", "role": "..." (optional) }
    """
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")
    role = data.get("role", "user")

    # Validate inputs
    if not username or not password:
        return {"status": "error", "message": "Username and password are required."}

    users = mongo.db.users

    # Check for existing user
    if users.find_one({"username": username}):
        return {"status": "error", "message": "User already exists."}

    # Hash password and insert
    hashed_pw = generate_password_hash(password)
    users.insert_one(
        {
            "username": username,
            "password": hashed_pw,
            "role": role,
            "created_at": datetime.utcnow(),
            "failed_attempts": 0,
            "lockout_time": None,
        }
    )

    return {
        "status": "success",
        "message": f"User '{username}' registered successfully!",
    }


def login_user(_, mongo):
    """
    Expects JSON { "username": "...", "password": "..." }
    Enforces a 10‑minute lockout after 3 failed attempts.
    """
    data = request.get_json()
    username = data.get("username")
    password = data.get("password")

    # Validate inputs
    if not username or not password:
        return {"status": "error", "message": "Username and password are required."}

    users = mongo.db.users
    user = users.find_one({"username": username})
    if not user:
        return {"status": "error", "message": "Login failed: User not found."}

    # Check for lockout
    lockout = user.get("lockout_time")
    if lockout and datetime.utcnow() < lockout:
        return {
            "status": "error",
            "message": f"Account is locked until {lockout.isoformat()} UTC.",
        }

    # Verify password
    if not check_password_hash(user["password"], password):
        # Increment failed attempts
        users.update_one({"username": username}, {"$inc": {"failed_attempts": 1}})
        # Reload user doc to get updated failed_attempts
        user = users.find_one({"username": username})
        if user["failed_attempts"] >= 3:
            lockout_until = datetime.utcnow() + timedelta(minutes=10)
            users.update_one(
                {"username": username}, {"$set": {"lockout_time": lockout_until}}
            )
            return {
                "status": "error",
                "message": "Too many failed attempts. Account locked for 10 minutes.",
            }
        return {"status": "error", "message": "Login failed: Incorrect password."}

    # Successful login: reset counters
    users.update_one(
        {"username": username}, {"$set": {"failed_attempts": 0, "lockout_time": None}}
    )

    # Create a (stub) session token
    # Replace with real JWT or session logic as desired
    session_token = f"token-{username}-{int(datetime.utcnow().timestamp())}"

    return {
        "status": "success",
        "message": f"Welcome, {username}!",
        "session_token": session_token,
        "role": user.get("role", "user"),
    }
