from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.routers.group_router import get_current_user_id

from app.schemas.group_member import (
    GroupMemberResponse,
    GroupMemberRoleUpdate
)

from app.services.group_member_service import (
    list_group_members,
    change_member_role,
    remove_member,
    leave_group
)


router = APIRouter(
    prefix="/api/v1/groups",
    tags=["Group Members"]
)


# API 6: List all members of a group
@router.get(
    "/{group_id}/members",
    response_model=list[GroupMemberResponse]
)
def list_group_members_endpoint(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return list_group_members(
        db=db,
        group_id=group_id,
        user_id=current_user_id
    )
# API 7: Change a group member's role
@router.patch(
    "/{group_id}/members/{user_id}/role",
    response_model=GroupMemberResponse
)
def change_member_role_endpoint(
    group_id: UUID,
    user_id: str,
    role_data: GroupMemberRoleUpdate,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return change_member_role(
        db=db,
        group_id=group_id,
        target_user_id=user_id,
        requesting_user_id=current_user_id,
        new_role=role_data.role
    )
# API 8: Remove a member from a group
@router.delete(
    "/{group_id}/members/{user_id}",
    status_code=204
)
def remove_member_endpoint(
    group_id: UUID,
    user_id: str,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    remove_member(
        db=db,
        group_id=group_id,
        target_user_id=user_id,
        requesting_user_id=current_user_id
    )
# API 9: Leave a group
@router.post(
    "/{group_id}/leave",
    status_code=204
)
def leave_group_endpoint(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    leave_group(
        db=db,
        group_id=group_id,
        user_id=current_user_id
    )