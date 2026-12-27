from typing import TYPE_CHECKING
from sqlalchemy import String, text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

if TYPE_CHECKING:
    from app.models.removal import Removal

class User(Base):
    __tablename__ = "users"
    
    id: Mapped[int] = mapped_column(primary_key=True, autoincrement=True)
    username: Mapped[str] = mapped_column(String(100), unique=True)
    hashed_password: Mapped[str] = mapped_column(String(255))
    admin: Mapped[bool] = mapped_column(default=False, server_default=text("false"))
    
    removals: Mapped[list["Removal"]] = relationship(back_populates="owner", cascade="all, delete-orphan")