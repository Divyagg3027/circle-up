
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.database.session import get_db
from app.schemas.settlement_schema import (
    SettlementCreate,
    SettlementResponse,
)
from app.services.group_authorization_service import verify_group_membership
from app.services.settlement_service import (
    create_group_settlement,
    fetch_settlement,
    fetch_group_settlements,
    mark_settlement_completed,
    remove_settlement,
)

router = APIRouter(
    prefix="/settlements",
    tags=["Settlements"],
)


@router.post(
    "/",
    response_model=SettlementResponse,
    status_code=201,
)
def create_settlement_endpoint(
    request: SettlementCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    verify_group_membership(request.group_id, current_user)

    try:
        return create_group_settlement(
            db=db,
            group_id=request.group_id,
            paid_by=current_user["user_id"],
            paid_to=request.paid_to,
            amount=request.amount,
        )
    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error),
        )


@router.get(
    "/group/{group_id}",
    response_model=list[SettlementResponse],
)
def get_group_settlements(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    verify_group_membership(group_id, current_user)
    return fetch_group_settlements(db, group_id)


@router.get(
    "/{settlement_id}",
    response_model=SettlementResponse,
)
def get_settlement(
    settlement_id: UUID,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    settlement = fetch_settlement(db, settlement_id)

    if settlement is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Settlement not found",
        )

    verify_group_membership(settlement.group_id, current_user)
    return settlement


@router.patch(
    "/{settlement_id}/complete",
    response_model=SettlementResponse,
)
def complete_settlement(
    settlement_id: UUID,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    settlement = fetch_settlement(db, settlement_id)

    if settlement is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Settlement not found",
        )

    member = verify_group_membership(settlement.group_id, current_user)

    user_id = current_user["user_id"]

    if (
        user_id not in (settlement.paid_by, settlement.paid_to)
        and member["role"] != "ADMIN"
    ):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only the payer, receiver, or group admin can complete this settlement",
        )

    try:
        return mark_settlement_completed(db, settlement)
    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(error),
        )


@router.delete("/{settlement_id}")
def delete_settlement_endpoint(
    settlement_id: UUID,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    settlement = fetch_settlement(db, settlement_id)

    if settlement is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Settlement not found",
        )

    member = verify_group_membership(settlement.group_id, current_user)

    if (
        settlement.paid_by != current_user["user_id"]
        and member["role"] != "ADMIN"
    ):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Only the settlement creator or group admin can delete this settlement",
        )

    remove_settlement(db, settlement)

    return {
        "message": "Settlement deleted successfully"
    }
