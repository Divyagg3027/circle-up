
from datetime import datetime
from typing import Literal
from uuid import UUID

from pydantic import BaseModel, ConfigDict


# Allowed group roles
GroupRole = Literal["ADMIN", "MEMBER"]


# Schema for updating a member's role
class GroupMemberRoleUpdate(BaseModel):
    role: GroupRole


# Schema for returning group member details
class GroupMemberResponse(BaseModel):
    id: UUID
    group_id: UUID
    user_id: str
    role: GroupRole
    joined_at: datetime

    model_config = ConfigDict(from_attributes=True)
