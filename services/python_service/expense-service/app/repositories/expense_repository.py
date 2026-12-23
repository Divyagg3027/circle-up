
from sqlalchemy.orm import Session

from app.models.expense import Expense


def create_expense(
    db: Session,
    expense_data: dict
) -> Expense:
    expense = Expense(**expense_data)

    db.add(expense)

    # Send the INSERT to the database without committing.
    # This also makes the generated expense ID available.
    db.flush()

    return expense


def get_expense_by_id(
    db: Session,
    expense_id
) -> Expense | None:
    return (
        db.query(Expense)
        .filter(Expense.id == expense_id)
        .first()
    )


def get_expenses_by_group(
    db: Session,
    group_id
) -> list[Expense]:
    return (
        db.query(Expense)
        .filter(Expense.group_id == group_id)
        .order_by(Expense.created_at.desc())
        .all()
    )


def delete_expense(
    db: Session,
    expense: Expense
) -> None:
    db.delete(expense)
    db.commit()
