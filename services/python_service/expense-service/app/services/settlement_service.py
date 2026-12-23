from sqlalchemy.orm import Session

from app.models.settlement import Settlement
from app.repositories.settlement_repository import (
    create_settlement,
    get_settlement_by_id,
    get_settlements_by_group,
    update_settlement_status,
    delete_settlement,
)


def create_group_settlement(
    db: Session,
    group_id,
    paid_by: str,
    paid_to: str,
    amount,
) -> Settlement:

    if amount <= 0:
        raise ValueError("Settlement amount must be greater than zero.")

    if paid_by == paid_to:
        raise ValueError("Payer and receiver cannot be the same.")

    settlement_data = {
        "group_id": group_id,
        "paid_by": paid_by,
        "paid_to": paid_to,
        "amount": amount,
        "status": "pending",
    }

    return create_settlement(db, settlement_data)


def fetch_settlement(
    db: Session,
    settlement_id
) -> Settlement | None:
    return get_settlement_by_id(db, settlement_id)


def fetch_group_settlements(
    db: Session,
    group_id
) -> list[Settlement]:
    return get_settlements_by_group(db, group_id)


def mark_settlement_completed(
    db: Session,
    settlement: Settlement
) -> Settlement:

    if settlement.status == "completed":
        raise ValueError("Settlement is already completed.")

    return update_settlement_status(
        db,
        settlement,
        "completed",
    )


def remove_settlement(
    db: Session,
    settlement: Settlement
) -> None:
    delete_settlement(db, settlement)