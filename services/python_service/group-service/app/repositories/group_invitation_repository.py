
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.group_invitation import GroupInvitation


def create_invitation(
    db: Session,
    group_id: UUID,
    invited_user_id: str,
    invited_by: str
) -> GroupInvitation:
    """
    Create a group invitation.
    """

    new_invitation = GroupInvitation(
        group_id=group_id,
        invited_user_id=invited_user_id,
        invited_by=invited_by,
        status="PENDING"
    )

    db.add(new_invitation)
    db.flush()
    db.refresh(new_invitation)

    return new_invitation

def get_invitation_by_id(
    db: Session,
    invitation_id: UUID
) -> GroupInvitation | None:
    """
    Retrieve an invitation using its ID.
    """

    return (
        db.query(GroupInvitation)
        .filter(GroupInvitation.id == invitation_id)
        .first()
    )

def get_user_invitations(
    db: Session,
    user_id: str
) -> list[GroupInvitation]:
    """
    Retrieve all invitations received by a user.
    """

    return (
        db.query(GroupInvitation)
        .filter(GroupInvitation.invited_user_id == user_id)
        .order_by(GroupInvitation.created_at.desc())
        .all()
    )

def get_group_invitations(
    db: Session,
    group_id: UUID
) -> list[GroupInvitation]:
    """
    Retrieve all invitations sent for a group.
    """

    return (
        db.query(GroupInvitation)
        .filter(GroupInvitation.group_id == group_id)
        .order_by(GroupInvitation.created_at.desc())
        .all()
    )

def update_invitation_status(
    db: Session,
    invitation: GroupInvitation,
    new_status: str
) -> GroupInvitation:
    """
    Update the status of an invitation.
    """

    invitation.status = new_status

    db.flush()
    db.refresh(invitation)

    return invitation

def get_pending_group_invitation(
    db: Session,
    group_id: UUID,
    invited_user_id: str
) -> GroupInvitation | None:
    """
    Retrieve a pending invitation for a specific user and group.
    """

    return (
        db.query(GroupInvitation)
        .filter(
            GroupInvitation.group_id == group_id,
            GroupInvitation.invited_user_id == invited_user_id,
            GroupInvitation.status == "PENDING"
        )
        .first()
    )
