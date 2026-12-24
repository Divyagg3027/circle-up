
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.event import Event


def create_event(
    db: Session,
    event_data: dict
) -> Event:
    event = Event(**event_data)

    db.add(event)
    db.commit()
    db.refresh(event)

    return event


def get_event_by_id(
    db: Session,
    event_id: UUID
) -> Event | None:
    return db.get(Event, event_id)


def get_events(
    db: Session,
    skip: int = 0,
    limit: int = 100
) -> list[Event]:
    return (
        db.query(Event)
        .order_by(Event.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def update_event(
    db: Session,
    event: Event,
    update_data: dict
) -> Event:
    for field, value in update_data.items():
        setattr(event, field, value)

    db.commit()
    db.refresh(event)

    return event


def delete_event(
    db: Session,
    event: Event
) -> None:
    db.delete(event)
    db.commit()
