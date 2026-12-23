
from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


# Schema for creating a new group
class GroupCreate(BaseModel):
    name: str = Field(
        min_length=1,
        max_length=100
    )

    description: str | None = None


# Schema for updating an existing group
class GroupUpdate(BaseModel):
    name: str | None = Field(
        default=None,
        min_length=1,
        max_length=100
    )

    description: str | None = None


# Schema for returning group details
class GroupResponse(BaseModel):
    id: UUID
    name: str
    description: str | None
    created_by: str
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
