
import uuid

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.group import Group

from app.repositories.group_repository import (
    create_group as create_group_record,
    get_group_by_id,
    get_groups_by_user_id,
    update_group as update_group_record,
    delete_group as delete_group_record,
)

from app.repositories.group_member_repository import (
    add_group_member,
    get_group_member,
)


def create_group(
    db: Session,
    name: str,
    description: str | None,
    created_by: str
) -> Group:
    """
    Create a group and automatically make its creator an ADMIN.
    """
    try:
        new_group = create_group_record(
            db=db,
            name=name,
            description=description,
            created_by=created_by
        )

        add_group_member(
            db=db,
            group_id=new_group.id,
            user_id=created_by,
            role="ADMIN"
        )

        db.commit()
        db.refresh(new_group)

        return new_group

    except Exception:
        db.rollback()
        raise


def get_group(db: Session, group_id: uuid.UUID, user_id: str) -> Group:
    group = get_group_by_id(db, group_id)

    if group is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Group not found"
        )

    member = get_group_member(db, group_id, user_id)

    if member is None:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not a member of this group"
        )

    return group


def get_user_groups(db: Session, user_id: str) -> list[Group]:
    return get_groups_by_user_id(db, user_id)


def update_group_details(
    db: Session,
    group_id: uuid.UUID,
    user_id: str,
    update_data: dict
) -> Group:
    group = get_group(db, group_id, user_id)

    member = get_group_member(db, group_id, user_id)

    if member.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can update group details"
        )

    allowed_fields = {"name", "description"}

    filtered_data = {
        key: value
        for key, value in update_data.items()
        if key in allowed_fields
    }

    if not filtered_data:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No valid group fields provided"
        )

    try:
        updated_group = update_group_record(
            db=db,
            group=group,
            update_data=filtered_data
        )

        db.commit()
        db.refresh(updated_group)

        return updated_group

    except Exception:
        db.rollback()
        raise


def delete_group(
    db: Session,
    group_id: uuid.UUID,
    user_id: str
) -> None:
    group = get_group(db, group_id, user_id)

    member = get_group_member(db, group_id, user_id)

    if member.role != "ADMIN":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only admins can delete a group"
        )

    try:
        delete_group_record(db, group)
        db.commit()

    except Exception:
        db.rollback()
        raise
