
from datetime import datetime
from uuid import UUID

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    model_validator
)

from app.models.event import EventStatus


# Request schema for creating an event
class EventCreate(BaseModel):
    title: str = Field(
        min_length=1,
        max_length=150
    )

    description: str | None = None

    location: str | None = Field(
        default=None,
        max_length=255
    )

    start_time: datetime
    end_time: datetime

    group_id: UUID | None = None

    @model_validator(mode="after")
    def validate_event_time(self):
        if self.end_time <= self.start_time:
            raise ValueError(
                "Event end time must be after start time"
            )
        return self


# Request schema for updating an event
class EventUpdate(BaseModel):
    title: str | None = Field(
        default=None,
        min_length=1,
        max_length=150
    )

    description: str | None = None

    location: str | None = Field(
        default=None,
        max_length=255
    )

    start_time: datetime | None = None
    end_time: datetime | None = None

    group_id: UUID | None = None
    status: EventStatus | None = None

    @model_validator(mode="after")
    def validate_event_time(self):
        if (
            self.start_time is not None
            and self.end_time is not None
            and self.end_time <= self.start_time
        ):
            raise ValueError(
                "Event end time must be after start time"
            )
        return self


# Response schema for returning event details
class EventResponse(BaseModel):
    id: UUID
    title: str
    description: str | None
    location: str | None
    start_time: datetime
    end_time: datetime
    creator_id: UUID
    group_id: UUID | None
    status: EventStatus
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
