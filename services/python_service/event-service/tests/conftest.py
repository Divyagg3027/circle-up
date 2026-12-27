
import base64
import jwt
import pytest

from datetime import datetime, timedelta, timezone

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database.base import Base
from app.database.session import get_db
from app.core.config import settings
from app.main import app

from app.models.event import Event
from app.models.event_participant import EventParticipant


TEST_DATABASE_URL = "sqlite://"
TEST_JWT_SECRET = b"0123456789abcdef0123456789abcdef"


def create_test_token(user_id: int) -> str:
    payload = {
        "userId": user_id,
        "role": "USER",
        "sub": f"user{user_id}@test.com",
        "exp": datetime.now(timezone.utc) + timedelta(hours=1)
    }

    return jwt.encode(
        payload,
        TEST_JWT_SECRET,
        algorithm="HS256"
    )


@pytest.fixture
def auth_headers(monkeypatch):
    monkeypatch.setattr(
        settings,
        "JWT_SECRET",
        base64.b64encode(TEST_JWT_SECRET).decode("utf-8")
    )

    def make_headers(user_id: int):
        token = create_test_token(user_id)
        return {"Authorization": f"Bearer {token}"}

    return make_headers


engine = create_engine(
    TEST_DATABASE_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool
)

TestingSessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


@pytest.fixture
def db_session():
    Base.metadata.create_all(bind=engine)

    db = TestingSessionLocal()

    try:
        yield db
    finally:
        db.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture
def client(db_session):
    def override_get_db():
        yield db_session

    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as test_client:
        yield test_client

    app.dependency_overrides.clear()
