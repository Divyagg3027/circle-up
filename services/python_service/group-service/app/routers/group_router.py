
from uuid import UUID
from app.services.group_service import update_group_details
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import base64
import jwt

from app.core.config import settings
from sqlalchemy.orm import Session

from app.database.session import get_db
from app.schemas.group import GroupCreate,GroupUpdate, GroupResponse
from app.services.group_service import (
    create_group,
    get_user_groups,
    get_group,
    update_group_details,
    delete_group,
)


router = APIRouter(
    prefix="/api/v1/groups",
    tags=["Groups"]
)


# JWT Bearer authentication
security = HTTPBearer(auto_error=False)


def get_current_user_id(
    credentials: HTTPAuthorizationCredentials = Depends(security)
) -> str:

    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication token is missing",
            headers={"WWW-Authenticate": "Bearer"}
        )

    token = credentials.credentials

    try:
        payload = jwt.decode(
            token,
            base64.b64decode(
                settings.jwt_secret,
                altchars=b"-_",
                validate=True
            ),
            algorithms=["HS256"]
        )

        user_id = payload.get("userId")

        if not isinstance(user_id, int) or isinstance(user_id, bool) or user_id <= 0:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid user ID in token"
            )

        return str(user_id)

    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired",
            headers={"WWW-Authenticate": "Bearer"}
        )

    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token",
            headers={"WWW-Authenticate": "Bearer"}
        )


# API 1: Create a group
@router.post(
    "/",
    response_model=GroupResponse,
    status_code=status.HTTP_201_CREATED
)
def create_group_endpoint(
    group_data: GroupCreate,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return create_group(
        db=db,
        name=group_data.name,
        description=group_data.description,
        created_by=current_user_id
    )


# API 2: Get all groups of the current user
@router.get(
    "/",
    response_model=list[GroupResponse]
)
def get_user_groups_endpoint(
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return get_user_groups(
        db=db,
        user_id=current_user_id
    )


# API 3: Get details of a specific group
@router.get(
    "/{group_id}",
    response_model=GroupResponse
)
def get_group_endpoint(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return get_group(
        db=db,
        group_id=group_id,
        user_id=current_user_id
    )

# API 4: Update group details
@router.patch(
    "/{group_id}",
    response_model=GroupResponse
)
def update_group_endpoint(
    group_id: UUID,
    group_data: GroupUpdate,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    return update_group_details(
        db=db,
        group_id=group_id,
        user_id=current_user_id,
        update_data=group_data.model_dump(exclude_unset=True)
    )
# API 5: Delete a group
@router.delete(
    "/{group_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_group_endpoint(
    group_id: UUID,
    db: Session = Depends(get_db),
    current_user_id: str = Depends(get_current_user_id)
):
    delete_group(
        db=db,
        group_id=group_id,
        user_id=current_user_id
    )

