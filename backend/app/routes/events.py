from fastapi import APIRouter, HTTPException
from typing import List
from ..database import db
from ..schemas.models import EventCreate
from bson import ObjectId

router = APIRouter()

def event_helper(event) -> dict:
    return {
        "id": str(event["_id"]),
        "title": event["title"],
        "description": event["description"],
        "date": event["date"],
        "location": event["location"],
        "image": event.get("image"),
    }

@router.get("/", response_model=List[dict])
async def get_events():
    events_cursor = db.events.find()
    events = await events_cursor.to_list(length=100)
    return [event_helper(event) for event in events]

@router.post("/", response_model=dict)
async def create_event(event: EventCreate):
    new_event = await db.events.insert_one(event.dict())
    created_event = await db.events.find_one({"_id": new_event.inserted_id})
    return event_helper(created_event)

@router.delete("/{event_id}")
async def delete_event(event_id: str):
    delete_result = await db.events.delete_one({"_id": ObjectId(event_id)})
    if delete_result.deleted_count == 1:
        return {"message": "Event deleted successfully"}
    raise HTTPException(status_code=404, detail="Event not found")
