from app.services.notification_service import send_notification
from decimal import Decimal

from sqlalchemy.orm import Session

from app.models.expense import Expense

from app.repositories.expense_repository import (
    create_expense,
    get_expense_by_id,
    get_expenses_by_group,
    delete_expense,
)

from app.repositories.expense_split_repository import (
    create_multiple_splits,
)

from app.services.split_service import (
    calculate_equal_split,
    calculate_exact_split,
    calculate_percentage_split,
)


def create_group_expense(
    db: Session,
    group_id,
    description: str,
    total: Decimal,
    paid_by: str,
    member_ids: list[str],
    split_type: str,
    shares: dict | None = None,
) -> Expense:

    if split_type == "equal":
        split_amounts = calculate_equal_split(
            total, member_ids
        )

    elif split_type == "exact":
        if not shares:
            raise ValueError("Exact shares are required.")

        split_amounts = calculate_exact_split(
            total, shares
        )

    elif split_type == "percentage":
        if not shares:
            raise ValueError("Percentages are required.")

        split_amounts = calculate_percentage_split(
            total, shares
        )

    else:
        raise ValueError("Invalid split type.")

    expense_data = {
        "group_id": group_id,
        "description": description,
        "amount": total,
        "paid_by": paid_by,
        "split_type": split_type,
    }

    try:
        # Step 1: Create expense without committing.
        expense = create_expense(db, expense_data)

        # Step 2: Prepare all split records.
        splits_data = [
            {
                "expense_id": expense.id,
                "user_id": user_id,
                "amount": amount,
            }
            for user_id, amount in split_amounts.items()
        ]

        # Step 3: Insert splits without committing.
        create_multiple_splits(db, splits_data)

        # Step 4: Commit expense and splits together.
        db.commit()

        db.refresh(expense)

        for user_id in member_ids:
            if user_id != paid_by:
                send_notification(
                    recipient_user_id=user_id,
                    title="New group expense",
                    message=f"A new expense '{description}' of {total} was added.",
                    notification_type="EXPENSE",
                    deduplication_key=f"expense-created:{expense.id}"
                )

        return expense

    except Exception:
        # Undo all pending database changes.
        db.rollback()
        raise


def fetch_expense(
    db: Session,
    expense_id
) -> Expense | None:
    return get_expense_by_id(db, expense_id)


def fetch_group_expenses(
    db: Session,
    group_id
) -> list[Expense]:
    return get_expenses_by_group(db, group_id)


def remove_expense(
    db: Session,
    expense_id
) -> bool:
    expense = get_expense_by_id(db, expense_id)

    if expense is None:
        return False

    delete_expense(db, expense)

    return True
