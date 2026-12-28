from fastapi import APIRouter, HTTPException

from app.schemas.user import UserResponse, UserCreate
from app.schemas.auth import Login, Token
from app.api.dependencies import DBSession
from app.models.user import User
from app.core.security import hash_password, verify_password, create_access_token

auth_router = APIRouter(prefix="/auth", tags=["AUTH"])

@auth_router.post("/register", status_code=201, response_model=UserResponse)
async def Register(db: DBSession, data: UserCreate):
    exists = db.query(User).filter(User.username==data.username).first()
    
    if exists:
        raise HTTPException(status_code=409, detail="username already exists")
    
    hashed_password = hash_password(data.password.get_secret_value())
    
    user = User(
        username=data.username,
        hashed_password=hashed_password
    )
    
    db.add(user)
    db.commit()
    db.refresh(user)
    
    return user

@auth_router.post("/login", status_code=200, response_model=Token)
async def Login(db: DBSession, data: Login):
    user = db.query(User).filter(User.username==data.username).first()
    
    if not user or not verify_password(data.password.get_secret_value(), user.hashed_password):
        raise HTTPException(status_code=401, detail="access danied")
    
    return {
        "access_token": create_access_token(user.id),
        "token_type": "Bearer"
    }