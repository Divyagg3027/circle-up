import uuid
from datetime import datetime
import enum

from sqlalchemy import (
    BigInteger,
    Uuid,
    DateTime,
    Enum,
    ForeignKey,
    UniqueConstraint,
    func
)
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


class ParticipantStatus(str, enum.Enum):
    JOINED = "joined"
    CANCELLED = "cancelled"


class EventParticipant(Base):
    __tablename__ = "event_participants"

    __table_args__ = (
        UniqueConstraint(
            "event_id",
            "user_id",
            name="uq_event_participant_user"
        ),
    )

    id: Mapped[uuid.UUID] = mapped_column(
        Uuid,
        primary_key=True,
        default=uuid.uuid4
    )

    event_id: Mapped[uuid.UUID] = mapped_column(
        Uuid,
        ForeignKey("events.id", ondelete="CASCADE"),
        nullable=False,
        index=True
    )

    user_id: Mapped[int] = mapped_column(
    BigInteger,
    nullable=False,
    index=True
)

    joined_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False
    )

    status: Mapped[ParticipantStatus] = mapped_column(
        Enum(
		ParticipantStatus,
		values_callable=lambda enum_cls: [member.value for member in enum_cls]
	),
        default=ParticipantStatus.JOINED,
        nullable=False
    )