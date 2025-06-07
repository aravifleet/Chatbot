from flask import Blueprint, request, jsonify
from nlp_engine.spacy_parser import extract_task_info
from db.db import timesheets_collection
import datetime

timesheet_bp = Blueprint("timesheet", __name__)


@timesheet_bp.route("/api/process", methods=["POST"])
def process_message():
    data = request.json
    message = data.get("message")
    user_id = data.get("user_id")

    task, hours = extract_task_info(message)
    if not task or not hours:
        return jsonify({"reply": "Could not understand task or hours."})

    entry = {
        "user_id": user_id,
        "task": task,
        "hours": hours,
        "date": datetime.date.today().isoformat(),
    }
    timesheets_collection.insert_one(entry)
    return jsonify({"reply": f'Task "{task}" for {hours} hours saved!'})


@timesheet_bp.route("/view", methods=["GET"])
def view_timesheets():
    user_id = request.args.get("user_id")
    entries = list(timesheets_collection.find({"user_id": user_id}))
    for e in entries:
        e["_id"] = str(e["_id"])
    return jsonify(entries)
