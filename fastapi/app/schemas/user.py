from typing import Annotated, Self
from pydantic import BaseModel, Field, SecretStr, ConfigDict, model_validator

class UserCreate(BaseModel):
    username: Annotated[str, Field(min_length=3, max_length=100, pattern=r"^[a-zA-Z0-9_]+$") ]
    password: Annotated[SecretStr, Field(min_length=5, max_length=100)]
    retype_password: SecretStr
    
    model_config = ConfigDict(
        str_strip_whitespace=True
    )
    
    @model_validator(mode="after")
    def check_password_match(self) -> Self:
        if (self.password != self.retype_password):
            raise ValueError("Passwords do not match")
        return self
    
class UserResponse(BaseModel):
    id: int
    username: str
    admin: bool
    
    model_config = ConfigDict(
        str_strip_whitespace=True,
        from_attributes=True
    )