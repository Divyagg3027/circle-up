
from decimal import Decimal

import pytest

from app.services.split_service import (
    calculate_equal_split,
    calculate_exact_split,
    calculate_percentage_split,
)


def test_equal_split():
    result = calculate_equal_split(
        Decimal("900.00"),
        ["user1", "user2", "user3"]
    )

    assert result == {
        "user1": Decimal("300.00"),
        "user2": Decimal("300.00"),
        "user3": Decimal("300.00"),
    }


def test_equal_split_handles_remaining_cents():
    result = calculate_equal_split(
        Decimal("100.00"),
        ["user1", "user2", "user3"]
    )

    assert sum(result.values()) == Decimal("100.00")
    assert sorted(result.values()) == [
        Decimal("33.33"),
        Decimal("33.33"),
        Decimal("33.34"),
    ]


def test_equal_split_rejects_empty_members():
    with pytest.raises(ValueError):
        calculate_equal_split(Decimal("100.00"), [])


def test_equal_split_rejects_duplicate_members():
    with pytest.raises(ValueError):
        calculate_equal_split(
            Decimal("100.00"),
            ["user1", "user1"]
        )


def test_exact_split():
    result = calculate_exact_split(
        Decimal("900.00"),
        {
            "user1": Decimal("500.00"),
            "user2": Decimal("250.00"),
            "user3": Decimal("150.00"),
        }
    )

    assert sum(result.values()) == Decimal("900.00")


def test_exact_split_rejects_incorrect_total():
    with pytest.raises(ValueError):
        calculate_exact_split(
            Decimal("900.00"),
            {
                "user1": Decimal("500.00"),
                "user2": Decimal("300.00"),
            }
        )


def test_exact_split_rejects_negative_amount():
    with pytest.raises(ValueError):
        calculate_exact_split(
            Decimal("100.00"),
            {
                "user1": Decimal("-10.00"),
                "user2": Decimal("110.00"),
            }
        )


def test_percentage_split():
    result = calculate_percentage_split(
        Decimal("1000.00"),
        {
            "user1": Decimal("50"),
            "user2": Decimal("30"),
            "user3": Decimal("20"),
        }
    )

    assert result == {
        "user1": Decimal("500.00"),
        "user2": Decimal("300.00"),
        "user3": Decimal("200.00"),
    }


def test_percentage_split_handles_rounding():
    result = calculate_percentage_split(
        Decimal("100.00"),
        {
            "user1": Decimal("33.33"),
            "user2": Decimal("33.33"),
            "user3": Decimal("33.34"),
        }
    )

    assert sum(result.values()) == Decimal("100.00")


def test_percentage_split_rejects_invalid_percentage():
    with pytest.raises(ValueError):
        calculate_percentage_split(
            Decimal("100.00"),
            {
                "user1": Decimal("60"),
                "user2": Decimal("30"),
            }
        )
