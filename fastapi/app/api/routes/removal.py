from typing import Annotated
from fastapi import APIRouter, Depends, Query

from app.api.dependencies import get_current_user_id, DBSession
from app.schemas.removal import RemovalResponse, RemovalCreate
from app.models.removal import Removal

removal_router = APIRouter(prefix="/removals", tags=["REMOVALS"], dependencies=[Depends(get_current_user_id)])

@removal_router.post("/create", status_code=201, response_model=RemovalResponse)
def create_removal(
    db: DBSession, 
    data: RemovalCreate, 
    current_user_id: Annotated[int, Depends(get_current_user_id)]
):
    removal = Removal(
        description=data.description,
        removal_responsible=data.removal_responsible,
        destination=data.destination,
        user_id=current_user_id
    )
    
    db.add(removal)
    db.commit()
    db.refresh(removal)
    
    return removal
    
@removal_router.get("/list", status_code=200, response_model=list[RemovalResponse])
def list_user_removals(
    db: DBSession,
    current_user_id: Annotated[int, Depends(get_current_user_id)],
    skip: Annotated[int, Query(ge=0)] = 0,
    limit: Annotated[int, Query(ge=1, le=100)] = 20,
):
    removals = db.query(Removal).filter(Removal.user_id==current_user_id).offset(skip).limit(limit).all()
    return removals