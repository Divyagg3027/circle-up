
from decimal import Decimal, ROUND_DOWN

CENT = Decimal("0.01")


def calculate_equal_split(
    total: Decimal,
    member_ids: list[str]
) -> dict[str, Decimal]:
    if total <= 0:
        raise ValueError("Total expense must be greater than zero.")

    if not member_ids:
        raise ValueError("At least one member is required.")

    if len(set(member_ids)) != len(member_ids):
        raise ValueError("Duplicate member IDs are not allowed.")

    total_cents = int(total * 100)
    base_cents, remainder = divmod(total_cents, len(member_ids))

    return {
        member_id: Decimal(
            base_cents + (1 if index < remainder else 0)
        ) / 100
        for index, member_id in enumerate(member_ids)
    }


def calculate_exact_split(
    total: Decimal,
    shares: dict[str, Decimal]
) -> dict[str, Decimal]:
    if total <= 0:
        raise ValueError("Total expense must be greater than zero.")

    if not shares:
        raise ValueError("At least one member share is required.")

    if any(amount < 0 for amount in shares.values()):
        raise ValueError("Share amounts cannot be negative.")

    if any(amount != amount.quantize(CENT) for amount in shares.values()):
        raise ValueError("Share amounts must have at most two decimal places.")

    if sum(shares.values(), Decimal("0")) != total:
        raise ValueError("Individual shares must equal the total expense.")

    return shares.copy()


def calculate_percentage_split(
    total: Decimal,
    percentages: dict[str, Decimal]
) -> dict[str, Decimal]:
    if total <= 0:
        raise ValueError("Total expense must be greater than zero.")

    if not percentages:
        raise ValueError("At least one member percentage is required.")

    if any(value < 0 for value in percentages.values()):
        raise ValueError("Percentages cannot be negative.")

    if sum(percentages.values(), Decimal("0")) != Decimal("100"):
        raise ValueError("Percentages must add up to 100.")

    raw_shares = {
        member_id: total * percentage / Decimal("100")
        for member_id, percentage in percentages.items()
    }

    rounded_shares = {
        member_id: amount.quantize(CENT, rounding=ROUND_DOWN)
        for member_id, amount in raw_shares.items()
    }

    remaining_cents = int(
        (total - sum(rounded_shares.values(), Decimal("0"))) * 100
    )

    # Distribute remaining cents by largest fractional remainder.
    ranked_members = sorted(
        raw_shares,
        key=lambda member_id: (
            raw_shares[member_id] - rounded_shares[member_id]
        ),
        reverse=True
    )

    for member_id in ranked_members[:remaining_cents]:
        rounded_shares[member_id] += CENT

    return rounded_shares
