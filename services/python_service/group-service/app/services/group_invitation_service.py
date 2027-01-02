
from uuid import UUID
from datetime import datetime, timezone

from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.services.notification_service import send_notification
from app.repositories.group_invitation_repository import (
    create_invitation,
    get_invitation_by_id,
    get_user_invitations,
    get_group_invitations,
    update_invitation_status,
    get_pending_group_invitation,
)
from app.repositories.group_member_repository import (
    get_group_member,
    add_group_member,
)
from app.services.group_service import get_group


def send_invitation(
    db: Session,
    group_id: UUID,
    invited_user_id: str,
    requesting_user_id: str
):
    # Verify the group exists and requester is a member.
    get_group(db, group_id, requesting_user_id)

    requester = get_group_member(
        db, group_id, requesting_user_id
    )

    if requester.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can send invitations"
        )

    # Prevent inviting an existing member.
    existing_member = get_group_member(
        db, group_id, invited_user_id
    )

    if existing_member is not None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="User is already a group member"
        )

    # Prevent duplicate pending invitations.
    pending = get_pending_group_invitation(
        db, group_id, invited_user_id
    )

    if pending is not None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="A pending invitation already exists"
        )

    try:
        invitation = create_invitation(
            db=db,
            group_id=group_id,
            invited_user_id=invited_user_id,
            invited_by=requesting_user_id
        )

        db.commit()
        db.refresh(invitation)

        send_notification(
            recipient_user_id=invited_user_id,
            title="New group invitation",
            message=f"You have received an invitation to join a group.",
            notification_type="GROUP",
            deduplication_key=f"group-invitation:{invitation.id}"
        )

        return invitation

    except Exception:
        db.rollback()
        raise


def get_received_invitations(
    db: Session,
    user_id: str
):
    return get_user_invitations(db, user_id)


def get_invitations_for_group(
    db: Session,
    group_id: UUID,
    user_id: str
):
    group = get_group(db, group_id, user_id)

    member = get_group_member(db, group.id, user_id)

    if member.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can view group invitations"
        )

    return get_group_invitations(db, group_id)


def respond_to_invitation(
    db: Session,
    invitation_id: UUID,
    user_id: str,
    accept: bool
):
    invitation = get_invitation_by_id(db, invitation_id)

    if invitation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Invitation not found"
        )

    if invitation.invited_user_id != user_id:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This invitation does not belong to you"
        )

    if invitation.status != "PENDING":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This invitation is no longer pending"
        )

    now = datetime.now(timezone.utc)

    if invitation.expires_at is not None and invitation.expires_at <= now:
        try:
            update_invitation_status(
                db, invitation, "EXPIRED"
            )
            db.commit()
        except Exception:
            db.rollback()
            raise

        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This invitation has expired"
        )

    try:
        if accept:
            # Add the invited user as a MEMBER.
            add_group_member(
                db=db,
                group_id=invitation.group_id,
                user_id=user_id,
                role="MEMBER"
            )

            new_status = "ACCEPTED"
        else:
            new_status = "REJECTED"

        update_invitation_status(
            db, invitation, new_status
        )

        # Membership and invitation status are saved together.
        db.commit()
        db.refresh(invitation)

        return invitation

    except Exception:
        db.rollback()
        raise


def cancel_invitation(
    db: Session,
    invitation_id: UUID,
    requesting_user_id: str
):
    invitation = get_invitation_by_id(db, invitation_id)

    if invitation is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Invitation not found"
        )

    # Verify the requester is an admin of this group.
    member = get_group_member(
        db,
        invitation.group_id,
        requesting_user_id
    )

    if member is None or member.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only group admins can cancel invitations"
        )

    if invitation.status != "PENDING":
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Only pending invitations can be cancelled"
        )

    try:
        update_invitation_status(
            db, invitation, "CANCELLED"
        )

        db.commit()
        db.refresh(invitation)

        return invitation

    except Exception:
        db.rollback()
        raise
