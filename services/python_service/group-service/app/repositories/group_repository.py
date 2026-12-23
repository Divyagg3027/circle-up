
import uuid

from sqlalchemy.orm import Session

from app.models.group import Group

from sqlalchemy.orm import Session

from app.models.group import Group

from app.models.group_member import GroupMember

def create_group(
    db: Session,
    name: str,
    description: str | None,
    created_by: str
) -> Group:
    """
    Create and save a new group in the database.
    """

    # Create a Group model object
    new_group = Group(
        name=name,
        description=description,
        created_by=created_by
    )

    # Add the group to the database session
    db.add(new_group)

    # Send the INSERT statement to PostgreSQL
    db.flush()

    # Refresh the object with database-generated values
    db.refresh(new_group)

    return new_group


def get_group_by_id(
    db: Session,
    group_id: uuid.UUID
) -> Group | None:
    """
    Retrieve a group using its ID.
    """

    return db.query(Group).filter(
        Group.id == group_id
    ).first()


def get_groups_by_user_id(
    db: Session,
    user_id: str
) -> list[Group]:
    """
    Retrieve all groups belonging to a user.
    """

    return (
        db.query(Group)
        .join(
            GroupMember,
            Group.id == GroupMember.group_id
        )
        .filter(GroupMember.user_id == user_id)
        .all()
    )

def update_group(
    db: Session,
    group: Group,
    update_data: dict
) -> Group:
    """
    Update the details of an existing group.
    """

    for field, value in update_data.items():
        setattr(group, field, value)

    db.flush()
    db.refresh(group)

    return group

def delete_group(
    db: Session,
    group: Group
) -> None:
    """
    Delete a group from the database.
    """

    db.delete(group)
    db.flush()
