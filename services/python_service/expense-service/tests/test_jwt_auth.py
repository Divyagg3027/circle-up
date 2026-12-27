import base64
from unittest.mock import patch

import jwt
import pytest
from fastapi import HTTPException
from fastapi.security import HTTPAuthorizationCredentials

from app.core.security import get_current_user


TEST_SECRET = base64.b64encode(
    b"circleup-test-secret-key-32-bytes!"
).decode()


def create_token(payload, secret=TEST_SECRET):
    return jwt.encode(
        payload,
        base64.b64decode(secret),
        algorithm="HS256",
    )


def create_credentials(token):
    return HTTPAuthorizationCredentials(
        scheme="Bearer",
        credentials=token,
    )


def test_valid_jwt_token():
    token = create_token({"userId": 1, "role": "USER"})

    with patch("app.core.security.settings.jwt_secret", TEST_SECRET):
        result = get_current_user(create_credentials(token))

    assert result == {
    "user_id": "1",
    "role": "USER",
    "token": token,
}


def test_missing_token():
    with pytest.raises(HTTPException) as error:
        get_current_user(None)

    assert error.value.status_code == 401


def test_invalid_token():
    with patch("app.core.security.settings.jwt_secret", TEST_SECRET):
        with pytest.raises(HTTPException) as error:
            get_current_user(create_credentials("invalid-token"))

    assert error.value.status_code == 401


def test_expired_token():
    token = create_token({
        "userId": 1,
        "role": "USER",
        "exp": 1,
    })

    with patch("app.core.security.settings.jwt_secret", TEST_SECRET):
        with pytest.raises(HTTPException) as error:
            get_current_user(create_credentials(token))

    assert error.value.status_code == 401


def test_invalid_user_id():
    token = create_token({"userId": -1, "role": "USER"})

    with patch("app.core.security.settings.jwt_secret", TEST_SECRET):
        with pytest.raises(HTTPException) as error:
            get_current_user(create_credentials(token))

    assert error.value.status_code == 401


def test_missing_role():
    token = create_token({"userId": 1})

    with patch("app.core.security.settings.jwt_secret", TEST_SECRET):
        with pytest.raises(HTTPException) as error:
            get_current_user(create_credentials(token))

    assert error.value.status_code == 401