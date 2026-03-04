from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import books, events, admin, contact

from .config import settings

app = FastAPI(title="Modern Library API")

# Parse CORS origins if it's a comma-separated string
origins = [o.strip() for o in settings.CORS_ORIGINS.split(",")] if settings.CORS_ORIGINS != "*" else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    return {"message": "Welcome to the Modern Library API"}

app.include_router(books.router, prefix="/api/books", tags=["Books"])
app.include_router(events.router, prefix="/api/events", tags=["Events"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])
app.include_router(contact.router, prefix="/api/contact", tags=["Contact"])
