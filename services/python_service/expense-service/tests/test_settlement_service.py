from decimal import Decimal
from unittest.mock import MagicMock, patch
from uuid import uuid4

import pytest

from app.services.settlement_service import (
    create_group_settlement,
    fetch_settlement,
    fetch_group_settlements,
    mark_settlement_completed,
    remove_settlement,
)


def test_create_settlement():
    db = MagicMock()
    fake_settlement = MagicMock()

    with patch(
        "app.services.settlement_service.create_settlement",
        return_value=fake_settlement,
    ) as mock_create:

        result = create_group_settlement(
            db=db,
            group_id=uuid4(),
            paid_by="user1",
            paid_to="user2",
            amount=Decimal("100.00"),
        )

    assert result == fake_settlement
    mock_create.assert_called_once()


def test_create_settlement_rejects_zero_amount():
    with pytest.raises(ValueError, match="greater than zero"):
        create_group_settlement(
            db=MagicMock(),
            group_id=uuid4(),
            paid_by="user1",
            paid_to="user2",
            amount=Decimal("0.00"),
        )


def test_create_settlement_rejects_same_users():
    with pytest.raises(ValueError, match="cannot be the same"):
        create_group_settlement(
            db=MagicMock(),
            group_id=uuid4(),
            paid_by="user1",
            paid_to="user1",
            amount=Decimal("100.00"),
        )


def test_fetch_settlement():
    db = MagicMock()
    fake_settlement = MagicMock()

    with patch(
        "app.services.settlement_service.get_settlement_by_id",
        return_value=fake_settlement,
    ):
        result = fetch_settlement(db, uuid4())

    assert result == fake_settlement


def test_fetch_group_settlements():
    db = MagicMock()
    fake_settlements = [MagicMock(), MagicMock()]

    with patch(
        "app.services.settlement_service.get_settlements_by_group",
        return_value=fake_settlements,
    ):
        result = fetch_group_settlements(db, uuid4())

    assert result == fake_settlements


def test_mark_settlement_completed():
    db = MagicMock()
    settlement = MagicMock()
    settlement.status = "pending"

    with patch(
        "app.services.settlement_service.update_settlement_status",
        return_value=settlement,
    ) as mock_update:

        result = mark_settlement_completed(db, settlement)

    assert result == settlement
    mock_update.assert_called_once_with(
        db, settlement, "completed"
    )


def test_mark_already_completed_settlement():
    db = MagicMock()
    settlement = MagicMock()
    settlement.status = "completed"

    with pytest.raises(ValueError, match="already completed"):
        mark_settlement_completed(db, settlement)


def test_remove_settlement():
    db = MagicMock()
    settlement = MagicMock()

    with patch(
        "app.services.settlement_service.delete_settlement"
    ) as mock_delete:

        remove_settlement(db, settlement)

    mock_delete.assert_called_once_with(db, settlement)