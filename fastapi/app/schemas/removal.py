from datetime import datetime
from pydantic import BaseModel, ConfigDict

class RemovalResponse(BaseModel):
    id: int
    user_id: int
    description: str
    removal_responsible: str
    destination: str
    processed_at: datetime | None
    created_at: datetime
    
    model_config = ConfigDict(
        from_attributes=True
    )
    
class RemovalCreate(BaseModel):
    description: str
    removal_responsible: str
    destination: str
    
    model_config = ConfigDict(
        str_strip_whitespace=True
    )