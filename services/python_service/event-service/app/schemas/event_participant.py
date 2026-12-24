
from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict

from app.models.event_participant import ParticipantStatus


class ParticipantResponse(BaseModel):
    id: UUID
    event_id: UUID
    user_id: UUID
    joined_at: datetime
    status: ParticipantStatus

    model_config = ConfigDict(from_attributes=True)
