
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.database.session import get_db
from app.schemas.expense_schema import ExpenseCreate, ExpenseResponse

from app.services.group_authorization_service import (
    verify_group_membership,
)

from app.services.expense_service import (
    create_group_expense,
    fetch_expense,
    fetch_group_expenses,
    remove_expense,
)

router = APIRouter(
    prefix="/expenses",
    tags=["Expenses"],
)


@router.get("/health")
def expense_health():
    return {"status": "Expense API online"}


@router.post("/", response_model=ExpenseResponse, status_code=201)
def create_expense_endpoint(
    request: ExpenseCreate,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    verify_group_membership(request.group_id, current_user)

    try:
        return create_group_expense(
            db=db,
            group_id=request.group_id,
            description=request.description,
            total=request.amount,
            paid_by=current_user["user_id"],
            member_ids=request.member_ids,
            split_type=request.split_type,
            shares=request.shares,
        )
    except ValueError as error:
        raise HTTPException(status_code=400, detail=str(error))


@router.get("/group/{group_id}", response_model=list[ExpenseResponse])
def get_group_expenses(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    verify_group_membership(group_id, current_user)
    return fetch_group_expenses(db, group_id)


@router.get("/{expense_id}", response_model=ExpenseResponse)
def get_expense(
    expense_id: UUID,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    expense = fetch_expense(db, expense_id)

    if expense is None:
        raise HTTPException(status_code=404, detail="Expense not found")

    verify_group_membership(expense.group_id, current_user)
    return expense


@router.delete("/{expense_id}")
def delete_expense_endpoint(
    expense_id: UUID,
    db: Session = Depends(get_db),
    current_user: dict = Depends(get_current_user),
):
    expense = fetch_expense(db, expense_id)

    if expense is None:
        raise HTTPException(status_code=404, detail="Expense not found")

    member = verify_group_membership(expense.group_id, current_user)

    if (
        expense.paid_by != current_user["user_id"]
        and member["role"] != "ADMIN"
    ):
        raise HTTPException(
            status_code=403,
            detail="Only the expense creator or group admin can delete this expense",
        )

    deleted = remove_expense(db, expense_id)

    if not deleted:
        raise HTTPException(status_code=404, detail="Expense not found")

    return {"message": "Expense deleted successfully"}
