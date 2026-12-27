
"""change user ids to bigint

Revision ID: 414c91fb3ee0
Revises: f421d6a57201
"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa


revision: str = "414c91fb3ee0"
down_revision: Union[str, Sequence[str], None] = "f421d6a57201"
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # Remove indexes and unique constraint before changing column types.
    op.drop_constraint(
        "uq_event_participant_user",
        "event_participants",
        type_="unique"
    )

    op.drop_index(
        "ix_event_participants_user_id",
        table_name="event_participants"
    )

    op.drop_index(
        "ix_events_creator_id",
        table_name="events"
    )

    # Replace UUID columns with BIGINT columns.
    op.drop_column("event_participants", "user_id")
    op.drop_column("events", "creator_id")

    op.add_column(
        "events",
        sa.Column("creator_id", sa.BigInteger(), nullable=False)
    )

    op.add_column(
        "event_participants",
        sa.Column("user_id", sa.BigInteger(), nullable=False)
    )

    # Recreate indexes and unique constraint.
    op.create_index(
        "ix_events_creator_id",
        "events",
        ["creator_id"],
        unique=False
    )

    op.create_index(
        "ix_event_participants_user_id",
        "event_participants",
        ["user_id"],
        unique=False
    )

    op.create_unique_constraint(
        "uq_event_participant_user",
        "event_participants",
        ["event_id", "user_id"]
    )


def downgrade() -> None:
    # This downgrade discards BIGINT user IDs and restores empty UUID columns.
    op.drop_constraint(
        "uq_event_participant_user",
        "event_participants",
        type_="unique"
    )

    op.drop_index(
        "ix_event_participants_user_id",
        table_name="event_participants"
    )

    op.drop_index(
        "ix_events_creator_id",
        table_name="events"
    )

    op.drop_column("event_participants", "user_id")
    op.drop_column("events", "creator_id")

    op.add_column(
        "events",
        sa.Column("creator_id", sa.Uuid(), nullable=False)
    )

    op.add_column(
        "event_participants",
        sa.Column("user_id", sa.Uuid(), nullable=False)
    )

    op.create_index(
        "ix_events_creator_id",
        "events",
        ["creator_id"],
        unique=False
    )

    op.create_index(
        "ix_event_participants_user_id",
        "event_participants",
        ["user_id"],
        unique=False
    )

    op.create_unique_constraint(
        "uq_event_participant_user",
        "event_participants",
        ["event_id", "user_id"]
    )
