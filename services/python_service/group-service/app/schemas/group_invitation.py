
from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


# Allowed invitation statuses
InvitationStatus = Literal[
    "PENDING",
    "ACCEPTED",
    "REJECTED",
    "CANCELLED",
    "EXPIRED"
]


# Schema for creating an invitation
class GroupInvitationCreate(BaseModel):
    invited_user_id: str = Field(
        min_length=1,
        max_length=255
    )


# Schema for returning invitation details
class GroupInvitationResponse(BaseModel):
    id: UUID
    group_id: UUID
    invited_user_id: str
    invited_by: str
    status: InvitationStatus
    created_at: datetime
    expires_at: datetime | None

    model_config = ConfigDict(from_attributes=True)
