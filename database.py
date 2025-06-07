from pymongo import MongoClient
from flask import current_app


# Connect to MongoDB
def init_app(app=None):
    client = MongoClient("mongodb://localhost:27017/")
    db = client["timesheet_app"]
    # Store the db connection in app.config
    if app:
        app.config["MONGO"] = db
    return db


# Get the DB connection from current_app
def get_db():
    return current_app.config["MONGO"]
