
import httpx
from uuid import UUID

from fastapi import HTTPException, status

from app.core.config import settings


def verify_group_membership(
    group_id: UUID,
    current_user: dict,
) -> dict:

    headers = {
        "Authorization": f"Bearer {current_user['token']}"
    }

    try:
        response = httpx.get(
            f"{settings.group_service_url}/api/v1/groups/{group_id}/members",
            headers=headers,
            timeout=5.0,
        )

        response.raise_for_status()

        members = response.json()

        if not isinstance(members, list):
            raise HTTPException(
                status_code=status.HTTP_502_BAD_GATEWAY,
                detail="Invalid membership response from Group Service",
            )

        for member in members:
            if member.get("user_id") == current_user["user_id"]:
                return member

        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="You are not a member of this group",
        )

    except HTTPException:
        raise

    except httpx.HTTPStatusError as error:
        if error.response.status_code == 401:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Group Service authentication failed",
            )

        if error.response.status_code == 403:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="You are not a member of this group",
            )
        if error.response.status_code == 404:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Group not found",
            )
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail="Group Service returned an unexpected response",
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Group Service is unavailable",
        )
