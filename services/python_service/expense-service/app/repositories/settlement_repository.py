from sqlalchemy.orm import Session

from app.models.settlement import Settlement


def create_settlement(
    db: Session,
    settlement_data: dict
) -> Settlement:
    settlement = Settlement(**settlement_data)

    db.add(settlement)
    db.commit()
    db.refresh(settlement)

    return settlement


def get_settlement_by_id(
    db: Session,
    settlement_id
) -> Settlement | None:
    return (
        db.query(Settlement)
        .filter(Settlement.id == settlement_id)
        .first()
    )


def get_settlements_by_group(
    db: Session,
    group_id
) -> list[Settlement]:
    return (
        db.query(Settlement)
        .filter(Settlement.group_id == group_id)
        .order_by(Settlement.created_at.desc())
        .all()
    )


def update_settlement_status(
    db: Session,
    settlement: Settlement,
    status: str
) -> Settlement:
    settlement.status = status

    db.commit()
    db.refresh(settlement)

    return settlement


def delete_settlement(
    db: Session,
    settlement: Settlement
) -> None:
    db.delete(settlement)
    db.commit()