
import base64
import binascii

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.config import settings


bearer_scheme = HTTPBearer(auto_error=False)


def get_jwt_signing_key() -> bytes:
    """Decode the shared Base64 JWT secret."""
    try:
        return base64.b64decode(
            settings.JWT_SECRET,
            altchars=b"-_",
            validate=True
        )
    except (ValueError, binascii.Error):
        raise RuntimeError("JWT_SECRET must be valid Base64")


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(bearer_scheme),
) -> dict:
    """Verify the Java-issued JWT and return its claims."""

    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Bearer token required",
            headers={"WWW-Authenticate": "Bearer"},
        )

    try:
        payload = jwt.decode(
            credentials.credentials,
            get_jwt_signing_key(),
            algorithms=["HS256"],
            options={"require": ["exp"]},
        )

        user_id = payload.get("userId")
        role = payload.get("role")

        if isinstance(user_id, bool) or not isinstance(user_id, int) or user_id <= 0:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid userId claim",
                headers={"WWW-Authenticate": "Bearer"},
            )

        if not isinstance(role, str) or not role.strip():
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid role claim",
                headers={"WWW-Authenticate": "Bearer"},
            )

        return payload

    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"},
        )
