from typing import Annotated
from fastapi import Depends, HTTPException
from sqlalchemy.orm import Session
from fastapi.security import OAuth2PasswordBearer
from jwt.exceptions import InvalidTokenError
import jwt

from app.core.database import get_db
from app.core.config import settings

DBSession = Annotated[Session, Depends(get_db)]

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_current_user_id(token: Annotated[str, Depends(oauth2_scheme)]) -> int:
    try:
        payload = jwt.decode(
            token,
            settings.secret_key.get_secret_value(),
            algorithms=[settings.algorithm]
        )
        
        user_id: str | None = payload.get("sub")
        
        if user_id is None:
            raise HTTPException(status_code=401, detail="Could not validate credentials")
        
        return int(user_id)
    except InvalidTokenError:
        raise HTTPException(status_code=401, detail="Could not validate credentials")