
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.group_member import GroupMember


def add_group_member(
    db: Session,
    group_id: UUID,
    user_id: str,
    role: str = "MEMBER"
) -> GroupMember:
    """
    Add a user to a group.
    """

    new_member = GroupMember(
        group_id=group_id,
        user_id=user_id,
        role=role
    )

    db.add(new_member)
    db.flush()
    db.refresh(new_member)

    return new_member

def get_group_member(
    db: Session,
    group_id: UUID,
    user_id: str
) -> GroupMember | None:
    """
    Retrieve a specific member from a group.
    """

    return (
        db.query(GroupMember)
        .filter(
            GroupMember.group_id == group_id,
            GroupMember.user_id == user_id
        )
        .first()
    )

def get_group_members(
    db: Session,
    group_id: UUID
) -> list[GroupMember]:
    """
    Retrieve all members belonging to a group.
    """

    return (
        db.query(GroupMember)
        .filter(GroupMember.group_id == group_id)
        .all()
    )

def update_member_role(
    db: Session,
    member: GroupMember,
    new_role: str
) -> GroupMember:
    """
    Update a group member's role.
    """

    member.role = new_role

    db.flush()
    db.refresh(member)

    return member

def remove_group_member(
    db: Session,
    member: GroupMember
) -> None:
    """
    Remove a user from a group.
    """

    db.delete(member)
    db.flush()
