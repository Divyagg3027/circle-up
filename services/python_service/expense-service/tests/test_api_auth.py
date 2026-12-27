import base64
from unittest.mock import patch

import jwt
from fastapi.testclient import TestClient

from app.main import app


TEST_SECRET = base64.b64encode(
    b"circleup-test-secret-key-32-bytes!"
).decode()


client = TestClient(app)


def create_test_token():
    return jwt.encode(
        {
            "userId": 1,
            "role": "USER",
        },
        base64.b64decode(TEST_SECRET),
        algorithm="HS256",
    )


def test_expense_creation_without_token():
    response = client.post(
        "/expenses/",
        json={}
    )

    assert response.status_code == 401


def test_settlement_creation_without_token():
    response = client.post(
        "/settlements/",
        json={}
    )

    assert response.status_code == 401


def test_expense_creation_with_invalid_token():
    response = client.post(
        "/expenses/",
        headers={"Authorization": "Bearer invalid-token"},
        json={}
    )

    assert response.status_code == 401


def test_settlement_creation_with_invalid_token():
    response = client.post(
        "/settlements/",
        headers={"Authorization": "Bearer invalid-token"},
        json={}
    )

    assert response.status_code == 401


def test_expense_health_is_public():
    response = client.get("/expenses/health")

    assert response.status_code == 200


def test_root_and_health_are_public():
    assert client.get("/").status_code == 200
    assert client.get("/health").status_code == 200
def test_valid_token_reaches_expense_endpoint():
    token = create_test_token()

    with patch(
        "app.core.security.settings.jwt_secret",
        TEST_SECRET,
    ), patch(
        "app.routers.expense_router.fetch_expense",
        return_value=None,
    ):
        response = client.get(
            "/expenses/00000000-0000-0000-0000-000000000001",
            headers={"Authorization": f"Bearer {token}"},
        )

    assert response.status_code == 404
    assert response.json()["detail"] == "Expense not found"


def test_valid_token_reaches_settlement_endpoint():
    token = create_test_token()

    with patch(
        "app.core.security.settings.jwt_secret",
        TEST_SECRET,
    ), patch(
        "app.routers.settlement_router.fetch_settlement",
        return_value=None,
    ):
        response = client.get(
            "/settlements/00000000-0000-0000-0000-000000000001",
            headers={"Authorization": f"Bearer {token}"},
        )

    assert response.status_code == 404
    assert response.json()["detail"] == "Settlement not found"