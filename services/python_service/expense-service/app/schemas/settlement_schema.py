from decimal import Decimal
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class SettlementCreate(BaseModel):
    group_id: UUID
    paid_by: str = Field(min_length=1, max_length=255)
    paid_to: str = Field(min_length=1, max_length=255)
    amount: Decimal = Field(
        gt=0,
        max_digits=12,
        decimal_places=2
    )


class SettlementResponse(BaseModel):
    id: UUID
    group_id: UUID
    paid_by: str
    paid_to: str
    amount: Decimal
    status: str

    model_config = ConfigDict(from_attributes=True)