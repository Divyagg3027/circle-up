from uuid import UUID

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.routers.group_router import get_current_user_id

from app.schemas.group_invitation import (
    GroupInvitationCreate,
    GroupInvitationResponse
)

from app.services.group_invitation_service import (
    send_invitation,
    get_received_invitations,
    get_invitations_for_group,
    respond_to_invitation,
    cancel_invitation
)

router = APIRouter(
    tags=["Group Invitations"]
)
# API 10: Send a group invitation
@router.post(
    "/api/v1/groups/{group_id}/invitations",
    response_model=GroupInvitationResponse,
    status_code=status.HTTP_201_CREATED
)
def send_invitation_endpoint(
    group_id: UUID,
    invitation_data: GroupInvitationCreate,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return send_invitation(
        db=db,
        group_id=group_id,
        invited_user_id=invitation_data.invited_user_id,
        requesting_user_id=current_user_id
    )
# API 11: View invitations received by the current user
@router.get(
    "/api/v1/invitations/received",
    response_model=list[GroupInvitationResponse]
)
def get_received_invitations_endpoint(
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return get_received_invitations(
        db=db,
        user_id=current_user_id
    )
# API 12: View all invitations for a group
@router.get(
    "/api/v1/groups/{group_id}/invitations",
    response_model=list[GroupInvitationResponse]
)
def get_group_invitations_endpoint(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return get_invitations_for_group(
        db=db,
        group_id=group_id,
        user_id=current_user_id
    )
# API 13: Accept a group invitation
@router.post(
    "/api/v1/invitations/{invitation_id}/accept",
    response_model=GroupInvitationResponse
)
def accept_invitation_endpoint(
    invitation_id: UUID,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return respond_to_invitation(
        db=db,
        invitation_id=invitation_id,
        user_id=current_user_id,
        accept=True
    )
# API 14: Reject a group invitation
@router.post(
    "/api/v1/invitations/{invitation_id}/reject",
    response_model=GroupInvitationResponse
)
def reject_invitation_endpoint(
    invitation_id: UUID,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return respond_to_invitation(
        db=db,
        invitation_id=invitation_id,
        user_id=current_user_id,
        accept=False
    )
# API 15: Cancel a pending group invitation
@router.delete(
    "/api/v1/invitations/{invitation_id}",
    response_model=GroupInvitationResponse
)
def cancel_invitation_endpoint(
    invitation_id: UUID,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return cancel_invitation(
        db=db,
        invitation_id=invitation_id,
        requesting_user_id=current_user_id
    )