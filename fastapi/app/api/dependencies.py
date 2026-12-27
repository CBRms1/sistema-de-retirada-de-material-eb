from typing import Annotated
from fastapi import Depends
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.config import get_settings, Settings

SettingsDep = Annotated[Settings, Depends(get_settings)]

DBSession = Annotated[Session, Depends(get_db)]