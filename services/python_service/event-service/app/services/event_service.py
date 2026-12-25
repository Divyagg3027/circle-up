
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.event import Event
from app.repositories import event_repository
from app.schemas.event import EventCreate, EventUpdate


def create_event(
    db: Session,
    event_data: EventCreate,
    creator_id: UUID
) -> Event:
    if event_data.group_id is not None:
        # Group membership validation will be integrated
        # with the Group Service later.
        pass

    data = event_data.model_dump()
    data["creator_id"] = creator_id

    return event_repository.create_event(db, data)


def get_event(
    db: Session,
    event_id: UUID
) -> Event:
    event = event_repository.get_event_by_id(db, event_id)

    if event is None:
        raise ValueError("Event not found")

    return event


def list_events(
    db: Session,
    skip: int = 0,
    limit: int = 100
) -> list[Event]:
    if skip < 0:
        raise ValueError("Skip cannot be negative")

    if limit < 1 or limit > 100:
        raise ValueError("Limit must be between 1 and 100")

    return event_repository.get_events(
        db=db,
        skip=skip,
        limit=limit
    )


def update_event(
    db: Session,
    event_id: UUID,
    event_data: EventUpdate
) -> Event:
    event = get_event(db, event_id)

    update_data = event_data.model_dump(exclude_unset=True)

    # Validate the final event time range, including
    # values that were not changed in this update.
    start_time = update_data.get("start_time", event.start_time)
    end_time = update_data.get("end_time", event.end_time)

    if end_time <= start_time:
        raise ValueError("Event end time must be after start time")

    return event_repository.update_event(
        db=db,
        event=event,
        update_data=update_data
    )


def delete_event(
    db: Session,
    event_id: UUID
) -> None:
    event = get_event(db, event_id)
    event_repository.delete_event(db, event)
