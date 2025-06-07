from datetime import datetime


def save_task(parsed_data, mongo):
    """
    Save a generic parsed task from the /api/process endpoint.
    """
    task_collection = mongo.db.tasks
    task_collection.insert_one(
        {
            **parsed_data,
            "created_at": datetime.utcnow(),
        }
    )
    return "Task saved successfully!"


def add_timesheet(data, mongo):
    """
    Insert a new timesheet entry.
    """
    entry = {
        "date": data.get("date"),
        "user_id": data.get("user_id"),
        "project": data.get("project"),
        "task": data.get("task"),
        "ticket": data.get("ticket"),
        "hours": data.get("hours"),
        "reason": data.get("reason", ""),  # Optional
        "created_at": datetime.utcnow(),
    }
    mongo.db.timesheets.insert_one(entry)


def view_timesheet(user_id, mongo):
    """
    Return all timesheet entries for a given user_id.
    """
    entries = list(mongo.db.timesheets.find({"user_id": user_id}, {"_id": 0}))
    return entries


def update_timesheet(user_id, updates, mongo):
    """
    Update fields of a timesheet entry for a given user_id.
    """
    result = mongo.db.timesheets.update_many({"user_id": user_id}, {"$set": updates})
    return result.matched_count > 0


def delete_timesheet(user_id, mongo):
    """
    Delete all timesheet entries for a given user_id.
    """
    result = mongo.db.timesheets.delete_many({"user_id": user_id})
    return result.deleted_count > 0
