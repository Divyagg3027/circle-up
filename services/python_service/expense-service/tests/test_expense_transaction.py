
from decimal import Decimal
from unittest.mock import MagicMock, patch
from uuid import uuid4

import pytest

from app.services.expense_service import create_group_expense


@patch("app.services.expense_service.create_multiple_splits")
@patch("app.services.expense_service.create_expense")
def test_expense_rolls_back_when_split_creation_fails(
    mock_create_expense,
    mock_create_splits,
):
    db = MagicMock()

    expense = MagicMock()
    expense.id = uuid4()

    mock_create_expense.return_value = expense

    mock_create_splits.side_effect = RuntimeError(
        "Simulated split insertion failure"
    )

    with pytest.raises(RuntimeError):
        create_group_expense(
            db=db,
            group_id=uuid4(),
            description="Transaction Test",
            total=Decimal("1200.00"),
            paid_by="user-001",
            member_ids=[
                "user-001",
                "user-002",
                "user-003",
            ],
            split_type="equal",
        )

    db.rollback.assert_called_once()
    db.commit.assert_not_called()


@patch("app.services.expense_service.create_multiple_splits")
@patch("app.services.expense_service.create_expense")
def test_expense_commits_when_all_splits_succeed(
    mock_create_expense,
    mock_create_splits,
):
    db = MagicMock()

    expense = MagicMock()
    expense.id = uuid4()

    mock_create_expense.return_value = expense

    result = create_group_expense(
        db=db,
        group_id=uuid4(),
        description="Successful Transaction",
        total=Decimal("1200.00"),
        paid_by="user-001",
        member_ids=[
            "user-001",
            "user-002",
            "user-003",
        ],
        split_type="equal",
    )

    assert result == expense
    db.commit.assert_called_once()
    db.rollback.assert_not_called()
    db.refresh.assert_called_once_with(expense)
