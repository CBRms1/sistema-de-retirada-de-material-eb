from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException

from app.api.dependencies import get_current_user_id, DBSession
from app.schemas.user import UserResponse
from app.models.user import User

user_router = APIRouter(prefix="/users", tags=["USERS"], dependencies=[Depends(get_current_user_id)])

@user_router.get("/me", status_code=200, response_model=UserResponse)
def get_current_user(db: DBSession, user_id: Annotated[int, Depends(get_current_user_id)]):
    user = db.query(User).filter(User.id==user_id).first()
    
    if not user:
        raise HTTPException(status_code=401, detail="unauthorized")
    
    return user