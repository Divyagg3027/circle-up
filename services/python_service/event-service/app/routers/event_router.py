
from uuid import UUID

from fastapi import APIRouter, Depends, Header, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.event import EventCreate, EventUpdate, EventResponse
from app.services import event_service


router = APIRouter(
    prefix="/events",
    tags=["Events"]
)


# Temporary identity header.
# Replace with shared JWT authentication once integrated
# with the Java authentication service.
def get_current_user_id(
    x_user_id: UUID = Header(..., alias="X-User-ID")
) -> UUID:
    return x_user_id


@router.post(
    "",
    response_model=EventResponse,
    status_code=status.HTTP_201_CREATED
)
def create_event(
    event_data: EventCreate,
    db: Session = Depends(get_db),
    creator_id: UUID = Depends(get_current_user_id)
):
    try:
        return event_service.create_event(
            db=db,
            event_data=event_data,
            creator_id=creator_id
        )
    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error)
        )


@router.get(
    "",
    response_model=list[EventResponse]
)
def list_events(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=100, ge=1, le=100),
    db: Session = Depends(get_db)
):
    return event_service.list_events(
        db=db,
        skip=skip,
        limit=limit
    )


@router.get(
    "/{event_id}",
    response_model=EventResponse
)
def get_event(
    event_id: UUID,
    db: Session = Depends(get_db)
):
    try:
        return event_service.get_event(
            db=db,
            event_id=event_id
        )
    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(error)
        )


@router.patch(
    "/{event_id}",
    response_model=EventResponse
)
def update_event(
    event_id: UUID,
    event_data: EventUpdate,
    db: Session = Depends(get_db)
):
    try:
        return event_service.update_event(
            db=db,
            event_id=event_id,
            event_data=event_data
        )
    except ValueError as error:
        if str(error) == "Event not found":
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=str(error)
            )

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error)
        )


@router.delete(
    "/{event_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_event(
    event_id: UUID,
    db: Session = Depends(get_db)
):
    try:
        event_service.delete_event(
            db=db,
            event_id=event_id
        )
    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(error)
        )
