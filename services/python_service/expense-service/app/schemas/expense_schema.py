from decimal import Decimal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field, field_validator
from typing import Literal


class ExpenseCreate(BaseModel):
    group_id: UUID
    description: str = Field(min_length=1, max_length=255)
    amount: Decimal = Field(gt=0, max_digits=12, decimal_places=2)
    paid_by: str = Field(min_length=1, max_length=255)
    member_ids: list[str] = Field(min_length=1)
    split_type: Literal["equal", "exact", "percentage"]
    shares: dict[str, Decimal] | None = None

    @field_validator("member_ids")
    @classmethod
    def validate_members(cls, members):
        if len(set(members)) != len(members):
            raise ValueError("Duplicate member IDs are not allowed.")
        return members


class ExpenseResponse(BaseModel):
    id: UUID
    group_id: UUID
    description: str
    amount: Decimal
    paid_by: str
    split_type: str

    model_config = ConfigDict(from_attributes=True)