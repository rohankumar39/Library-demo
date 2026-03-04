from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import OAuth2PasswordBearer
from ..schemas.models import AdminLogin, Token
from ..utils.auth import verify_password, create_access_token, get_password_hash
from ..config import settings
from datetime import timedelta

router = APIRouter()

# For demo purposes, we'll use a hardcoded admin hash. 
# In production, this should be in the DB.
ADMIN_USERNAME = "admin"
ADMIN_PASSWORD_HASH = get_password_hash("admin123") 

@router.post("/login", response_model=Token)
async def login(form_data: AdminLogin):
    if form_data.username != ADMIN_USERNAME or not verify_password(form_data.password, ADMIN_PASSWORD_HASH):
        raise HTTPException(status_code=401, detail="Incorrect username or password")
    
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": form_data.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}
