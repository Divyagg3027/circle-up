
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.repositories.group_member_repository import (
    add_group_member,
    get_group_member,
    get_group_members,
    update_member_role,
    remove_group_member,
)
from app.services.group_service import get_group


def list_group_members(
    db: Session,
    group_id: UUID,
    user_id: str
):
    # Only group members can view the member list.
    get_group(db, group_id, user_id)

    return get_group_members(db, group_id)


def change_member_role(
    db: Session,
    group_id: UUID,
    target_user_id: str,
    requesting_user_id: str,
    new_role: str
):
    # Check whether the requesting user is an admin.
    requesting_member = get_group_member(
        db, group_id, requesting_user_id
    )

    if requesting_member is None:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not a member of this group"
        )

    if requesting_member.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can change member roles"
        )

    if new_role not in {"ADMIN", "MEMBER"}:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid member role"
        )

    target_member = get_group_member(
        db, group_id, target_user_id
    )

    if target_member is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Group member not found"
        )

    # Prevent removing the last admin.
    if target_member.role == "ADMIN" and new_role != "ADMIN":
        members = get_group_members(db, group_id)
        admin_count = sum(
            1 for member in members if member.role == "ADMIN"
        )

        if admin_count <= 1:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A group must have at least one admin"
            )

    try:
        updated_member = update_member_role(
            db, target_member, new_role
        )
        db.commit()
        db.refresh(updated_member)

        return updated_member

    except Exception:
        db.rollback()
        raise


def remove_member(
    db: Session,
    group_id: UUID,
    target_user_id: str,
    requesting_user_id: str
):
    # Verify the requester belongs to the group.
    requesting_member = get_group_member(
        db, group_id, requesting_user_id
    )

    if requesting_member is None:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not a member of this group"
        )

    if requesting_member.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can remove members"
        )

    target_member = get_group_member(
        db, group_id, target_user_id
    )

    if target_member is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Group member not found"
        )

    # Prevent removing the last admin.
    if target_member.role == "ADMIN":
        members = get_group_members(db, group_id)
        admin_count = sum(
            1 for member in members if member.role == "ADMIN"
        )

        if admin_count <= 1:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="A group must have at least one admin"
            )

    try:
        remove_group_member(db, target_member)
        db.commit()

    except Exception:
        db.rollback()
        raise


def leave_group(
    db: Session,
    group_id: UUID,
    user_id: str
):
    member = get_group_member(db, group_id, user_id)

    if member is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="You are not a member of this group"
        )

    # An admin cannot leave if they are the only admin.
    if member.role == "ADMIN":
        members = get_group_members(db, group_id)
        admin_count = sum(
            1 for group_member in members
            if group_member.role == "ADMIN"
        )

        if admin_count <= 1:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Promote another member to admin before leaving"
            )

    try:
        remove_group_member(db, member)
        db.commit()

    except Exception:
        db.rollback()
        raise
