from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class BookBase(BaseModel):
    title: str
    author: str
    description: str
    category: str
    isbn: str
    status: str = "Available" # Available, Borrowed, Maintenance
    cover_image: Optional[str] = None
    published_year: int

class BookCreate(BookBase):
    pass

class Book(BookBase):
    id: str = Field(alias="_id")

class EventBase(BaseModel):
    title: str
    description: str
    date: datetime
    location: str
    image: Optional[str] = None

class EventCreate(EventBase):
    pass

class Event(EventBase):
    id: str = Field(alias="_id")

class ContactMessage(BaseModel):
    name: str
    email: str
    subject: str
    message: str
    created_at: datetime = Field(default_factory=datetime.utcnow)

class AdminLogin(BaseModel):
    username: str
    password: str

class Token(BaseModel):
    access_token: str
    token_type: str
