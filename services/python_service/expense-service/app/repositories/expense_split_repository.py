
from sqlalchemy.orm import Session

from app.models.expense_split import ExpenseSplit


def create_expense_split(
    db: Session,
    split_data: dict
) -> ExpenseSplit:
    split = ExpenseSplit(**split_data)

    db.add(split)
    db.flush()

    return split


def create_multiple_splits(
    db: Session,
    splits_data: list[dict]
) -> list[ExpenseSplit]:
    splits = [
        ExpenseSplit(**split_data)
        for split_data in splits_data
    ]

    db.add_all(splits)
    db.flush()

    return splits


def get_splits_by_expense(
    db: Session,
    expense_id
) -> list[ExpenseSplit]:
    return (
        db.query(ExpenseSplit)
        .filter(ExpenseSplit.expense_id == expense_id)
        .all()
    )


def get_splits_by_user(
    db: Session,
    user_id: str
) -> list[ExpenseSplit]:
    return (
        db.query(ExpenseSplit)
        .filter(ExpenseSplit.user_id == user_id)
        .all()
    )


def delete_splits_by_expense(
    db: Session,
    expense_id
) -> None:
    (
        db.query(ExpenseSplit)
        .filter(ExpenseSplit.expense_id == expense_id)
        .delete(synchronize_session=False)
    )

    db.commit()
