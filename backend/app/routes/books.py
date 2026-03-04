from fastapi import APIRouter, HTTPException, Depends
from typing import List, Optional
from ..database import db
from ..schemas.models import Book, BookCreate
from bson import ObjectId

router = APIRouter()

def book_helper(book) -> dict:
    return {
        "id": str(book["_id"]),
        "title": book["title"],
        "author": book["author"],
        "description": book["description"],
        "category": book["category"],
        "isbn": book["isbn"],
        "status": book["status"],
        "cover_image": book.get("cover_image"),
        "published_year": book["published_year"],
    }

@router.get("/", response_model=List[dict])
async def get_books(category: Optional[str] = None, search: Optional[str] = None):
    query = {}
    if category:
        query["category"] = category
    if search:
        query["$or"] = [
            {"title": {"$regex": search, "$options": "i"}},
            {"author": {"$regex": search, "$options": "i"}},
            {"isbn": {"$regex": search, "$options": "i"}}
        ]
    
    books_cursor = db.books.find(query)
    books = await books_cursor.to_list(length=100)
    return [book_helper(book) for book in books]

@router.get("/{book_id}")
async def get_book(book_id: str):
    book = await db.books.find_one({"_id": ObjectId(book_id)})
    if book:
        return book_helper(book)
    raise HTTPException(status_code=404, detail="Book not found")

@router.post("/", response_model=dict)
async def create_book(book: BookCreate):
    new_book = await db.books.insert_one(book.dict())
    created_book = await db.books.find_one({"_id": new_book.inserted_id})
    return book_helper(created_book)

@router.put("/{book_id}")
async def update_book(book_id: str, book: BookCreate):
    updated_book = await db.books.find_one_and_update(
        {"_id": ObjectId(book_id)}, {"$set": book.dict()}, return_document=True
    )
    if updated_book:
        return book_helper(updated_book)
    raise HTTPException(status_code=404, detail="Book not found")

@router.delete("/{book_id}")
async def delete_book(book_id: str):
    delete_result = await db.books.delete_one({"_id": ObjectId(book_id)})
    if delete_result.deleted_count == 1:
        return {"message": "Book deleted successfully"}
    raise HTTPException(status_code=404, detail="Book not found")
