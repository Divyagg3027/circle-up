from datetime import datetime, timezone
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.event_participant import ParticipantStatus
from app.repositories import event_repository
from app.repositories import participant_repository


def join_event(
    db: Session,
    event_id: UUID,
    user_id: UUID
):
    # Check whether the event exists.
    event = event_repository.get_event_by_id(db, event_id)

    if event is None:
        raise ValueError("Event not found")

    # Check whether the user has already joined.
    participant = participant_repository.get_participant(
        db, event_id, user_id
    )

    if participant is not None:
        if participant.status == ParticipantStatus.JOINED:
            raise ValueError("User has already joined this event")

        # Allow a previously cancelled participant to rejoin.
        return participant_repository.reactivate_participant(
            db, participant
        )

    return participant_repository.create_participant(
        db, event_id, user_id
    )


def list_event_participants(
    db: Session,
    event_id: UUID
):
    event = event_repository.get_event_by_id(db, event_id)

    if event is None:
        raise ValueError("Event not found")

    return participant_repository.get_event_participants(
        db, event_id
    )


def cancel_participation(
    db: Session,
    event_id: UUID,
    user_id: UUID
):
    event = event_repository.get_event_by_id(db, event_id)

    if event is None:
        raise ValueError("Event not found")

    participant = participant_repository.get_participant(
        db, event_id, user_id
    )

    if (
        participant is None
        or participant.status == ParticipantStatus.CANCELLED
    ):
        raise ValueError("Active participation not found")

    return participant_repository.cancel_participant(
        db, participant
    )