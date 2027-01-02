
import base64
import binascii

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.config import settings


security_scheme = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security_scheme),
):
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required",
            headers={"WWW-Authenticate": "Bearer"},
        )

    try:
        secret_key = base64.b64decode(
            settings.jwt_secret,
            altchars=b"-_",
            validate=True,
        )

        payload = jwt.decode(
            credentials.credentials,
            secret_key,
            algorithms=["HS256"],
        )

        user_id = payload.get("userId")
        role = payload.get("role")

        if (
            isinstance(user_id, bool)
            or not isinstance(user_id, int)
            or user_id <= 0
            or not isinstance(role, str)
            or not role.strip()
        ):
            raise ValueError("Invalid user claims")

        return {
            "user_id": str(user_id),
            "role": role,
            "token": credentials.credentials,
        }

    except (
        jwt.InvalidTokenError,
        ValueError,
        TypeError,
        binascii.Error,
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )
