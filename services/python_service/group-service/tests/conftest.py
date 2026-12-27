import pytest

from fastapi import HTTPException, Request
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.main import app
from app.database.base import Base
from app.database.session import get_db
from app.routers.group_router import get_current_user_id

# Import models so SQLAlchemy registers all tables.
from app.models import Group, GroupMember, GroupInvitation


@pytest.fixture
def client():
    # Create a temporary in-memory SQLite database.
    test_engine = create_engine(
        "sqlite://",
        connect_args={"check_same_thread": False},
        poolclass=StaticPool,
    )

    TestingSessionLocal = sessionmaker(
        bind=test_engine,
        autoflush=False,
        autocommit=False,
    )

    # Create tables in the temporary database.
    Base.metadata.create_all(bind=test_engine)

    # Override the application's database dependency.
    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    # Test-only authentication override.
    # Production JWT authentication remains unchanged.
    def override_get_current_user_id(request: Request):
        user_id = request.headers.get("X-User-ID")

        if not user_id:
            raise HTTPException(
                status_code=401,
                detail="Test user ID is missing"
            )

        return user_id

    app.dependency_overrides[get_db] = override_get_db
    app.dependency_overrides[get_current_user_id] = (
        override_get_current_user_id
    )

    with TestClient(app) as test_client:
        yield test_client

    # Clean up after the test.
    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=test_engine)
    test_engine.dispose()