from fastapi import APIRouter, HTTPException
from ..database import db
from ..schemas.models import ContactMessage
from bson import ObjectId

router = APIRouter()

@router.post("/")
async def save_contact_message(message: ContactMessage):
    new_message = await db.contacts.insert_one(message.dict())
    return {"message": "Message sent successfully", "id": str(new_message.inserted_id)}

@router.get("/")
async def get_messages():
    messages_cursor = db.contacts.find()
    messages = await messages_cursor.to_list(length=100)
    for msg in messages:
        msg["id"] = str(msg["_id"])
        del msg["_id"]
    return messages
