from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.event_participant import ParticipantResponse
from app.services import participant_service
from app.core.security import get_current_user


router = APIRouter(
    prefix="/events/{event_id}/participants",
    tags=["Event Participants"]
)


@router.post(
    "",
    response_model=ParticipantResponse,
    status_code=status.HTTP_201_CREATED
)
def join_event(
    event_id: UUID,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    user_id = current_user["userId"]

    try:
        return participant_service.join_event(
            db, event_id, user_id
        )
    except ValueError as error:
        message = str(error)

        if message == "Event not found":
            raise HTTPException(status_code=404, detail=message)

        raise HTTPException(status_code=409, detail=message)
@router.get(
    "",
    response_model=list[ParticipantResponse]
)
def list_event_participants(
    event_id: UUID,
    db: Session = Depends(get_db)
):
    try:
        return participant_service.list_event_participants(
            db, event_id
        )
    except ValueError as error:
        raise HTTPException(
            status_code=404,
            detail=str(error)
        )


@router.delete(
    "/me",
    status_code=status.HTTP_204_NO_CONTENT
)
def cancel_participation(
    event_id: UUID,
    current_user: dict = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    user_id = current_user["userId"]

    try:
        participant_service.cancel_participation(
            db, event_id, user_id
        )
    except ValueError as error:
        raise HTTPException(
            status_code=404,
            detail=str(error)
        )