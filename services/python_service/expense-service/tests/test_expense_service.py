from decimal import Decimal
from unittest.mock import MagicMock, patch
from uuid import uuid4

import pytest

from app.services.expense_service import (
    create_group_expense,
    fetch_expense,
    fetch_group_expenses,
    remove_expense,
)


def test_create_equal_split_expense():
    db = MagicMock()
    group_id = uuid4()

    fake_expense = MagicMock()
    fake_expense.id = uuid4()

    with patch(
        "app.services.expense_service.create_expense",
        return_value=fake_expense,
    ) as mock_create, patch(
        "app.services.expense_service.create_multiple_splits"
    ) as mock_splits:

        result = create_group_expense(
            db=db,
            group_id=group_id,
            description="Dinner",
            total=Decimal("300.00"),
            paid_by="user1",
            member_ids=["user1", "user2", "user3"],
            split_type="equal",
        )

    assert result == fake_expense
    mock_create.assert_called_once()
    mock_splits.assert_called_once()


def test_create_expense_rejects_invalid_split_type():
    db = MagicMock()

    with pytest.raises(ValueError, match="Invalid split type"):
        create_group_expense(
            db=db,
            group_id=uuid4(),
            description="Dinner",
            total=Decimal("300.00"),
            paid_by="user1",
            member_ids=["user1", "user2"],
            split_type="invalid",
        )


def test_fetch_expense():
    db = MagicMock()
    fake_expense = MagicMock()

    with patch(
        "app.services.expense_service.get_expense_by_id",
        return_value=fake_expense,
    ):
        result = fetch_expense(db, uuid4())

    assert result == fake_expense


def test_fetch_group_expenses():
    db = MagicMock()
    fake_expenses = [MagicMock(), MagicMock()]

    with patch(
        "app.services.expense_service.get_expenses_by_group",
        return_value=fake_expenses,
    ):
        result = fetch_group_expenses(db, uuid4())

    assert result == fake_expenses


def test_remove_existing_expense():
    db = MagicMock()
    fake_expense = MagicMock()

    with patch(
        "app.services.expense_service.get_expense_by_id",
        return_value=fake_expense,
    ), patch(
        "app.services.expense_service.delete_expense"
    ) as mock_delete:

        result = remove_expense(db, uuid4())

    assert result is True
    mock_delete.assert_called_once_with(db, fake_expense)


def test_remove_nonexistent_expense():
    db = MagicMock()

    with patch(
        "app.services.expense_service.get_expense_by_id",
        return_value=None,
    ), patch(
        "app.services.expense_service.delete_expense"
    ) as mock_delete:

        result = remove_expense(db, uuid4())

    assert result is False
    mock_delete.assert_not_called()