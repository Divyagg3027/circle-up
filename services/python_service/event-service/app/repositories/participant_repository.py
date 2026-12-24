
from datetime import datetime, timezone
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.event_participant import (
    EventParticipant,
    ParticipantStatus
)


def create_participant(
    db: Session,
    event_id: UUID,
    user_id: UUID
) -> EventParticipant:
    participant = EventParticipant(
        event_id=event_id,
        user_id=user_id
    )

    db.add(participant)
    db.commit()
    db.refresh(participant)

    return participant


def get_participant(
    db: Session,
    event_id: UUID,
    user_id: UUID
) -> EventParticipant | None:
    return (
        db.query(EventParticipant)
        .filter(
            EventParticipant.event_id == event_id,
            EventParticipant.user_id == user_id
        )
        .first()
    )


def get_event_participants(
    db: Session,
    event_id: UUID
) -> list[EventParticipant]:
    return (
        db.query(EventParticipant)
        .filter(
            EventParticipant.event_id == event_id,
            EventParticipant.status == ParticipantStatus.JOINED
        )
        .order_by(EventParticipant.joined_at.asc())
        .all()
    )


def cancel_participant(
    db: Session,
    participant: EventParticipant
) -> EventParticipant:
    participant.status = ParticipantStatus.CANCELLED

    db.commit()
    db.refresh(participant)

    return participant


def reactivate_participant(
    db: Session,
    participant: EventParticipant
) -> EventParticipant:
    participant.status = ParticipantStatus.JOINED
    participant.joined_at = datetime.now(timezone.utc)

    db.commit()
    db.refresh(participant)

    return participant
