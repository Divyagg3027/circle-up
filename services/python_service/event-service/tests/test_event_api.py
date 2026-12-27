
from datetime import datetime, timedelta, timezone
from uuid import uuid4


def event_payload():
    start_time = datetime.now(timezone.utc) + timedelta(days=1)

    return {
        "title": "CircleUp Team Meetup",
        "description": "A team networking event",
        "location": "Coimbatore",
        "start_time": start_time.isoformat(),
        "end_time": (start_time + timedelta(hours=2)).isoformat(),
        "group_id": None
    }


def test_health_endpoint(client):
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json()["status"] == "healthy"


def test_create_event(client, auth_headers):
    creator_id = 101

    response = client.post(
        "/events",
        json=event_payload(),
        headers=auth_headers(creator_id)
    )

    assert response.status_code == 201

    data = response.json()

    assert data["title"] == "CircleUp Team Meetup"
    assert data["creator_id"] == creator_id
    assert data["status"] == "upcoming"


def test_get_event(client, auth_headers):
    creator_id = 101

    create_response = client.post(
        "/events",
        json=event_payload(),
        headers=auth_headers(creator_id)
    )

    event_id = create_response.json()["id"]

    response = client.get(f"/events/{event_id}")

    assert response.status_code == 200
    assert response.json()["id"] == event_id


def test_list_events(client, auth_headers):
    creator_id = 101

    for _ in range(2):
        client.post(
            "/events",
            json=event_payload(),
            headers=auth_headers(creator_id)
        )

    response = client.get("/events")

    assert response.status_code == 200
    assert len(response.json()) == 2



def test_update_event(client, auth_headers):
    creator_id = 101

    create_response = client.post(
        "/events",
        json=event_payload(),
        headers=auth_headers(creator_id)
    )

    event_id = create_response.json()["id"]

    response = client.patch(
        f"/events/{event_id}",
        json={"title": "Updated CircleUp Meetup"},
        headers=auth_headers(creator_id)
    )

    assert response.status_code == 200
    assert response.json()["title"] == "Updated CircleUp Meetup"

def test_delete_event(client, auth_headers):
    creator_id = 101

    create_response = client.post(
        "/events",
        json=event_payload(),
        headers=auth_headers(creator_id)
    )

    event_id = create_response.json()["id"]

    response = client.delete(
    f"/events/{event_id}",
    headers=auth_headers(creator_id)
)
    assert response.status_code == 204

    get_response = client.get(f"/events/{event_id}")

    assert get_response.status_code == 404


def test_get_nonexistent_event(client):
    response = client.get(f"/events/{uuid4()}")

    assert response.status_code == 404


def test_create_event_with_invalid_time(client, auth_headers):
    start_time = datetime.now(timezone.utc) + timedelta(days=2)

    payload = {
        "title": "Invalid Event",
        "start_time": start_time.isoformat(),
        "end_time": (start_time - timedelta(hours=1)).isoformat()
    }

    response = client.post(
        "/events",
        json=payload,
        headers=auth_headers(101)
    )

    assert response.status_code == 422

def test_other_user_cannot_update_event(client, auth_headers):
    creator_id = 101
    another_user_id = 202

    create_response = client.post(
        "/events",
        json=event_payload(),
        headers=auth_headers(creator_id)
    )

    event_id = create_response.json()["id"]

    response = client.patch(
        f"/events/{event_id}",
        json={"title": "Unauthorized Update"},
        headers=auth_headers(another_user_id)
    )

    assert response.status_code == 403
    assert response.json()["detail"] == "Only the event creator can update this event"

def test_other_user_cannot_delete_event(client, auth_headers):
    creator_id = 101
    another_user_id = 202

    create_response = client.post(
        "/events",
        json=event_payload(),
        headers=auth_headers(creator_id)
    )

    event_id = create_response.json()["id"]

    response = client.delete(
        f"/events/{event_id}",
        headers=auth_headers(another_user_id)
    )

    assert response.status_code == 403
    assert response.json()["detail"] == "Only the event creator can delete this event"
def test_missing_jwt_returns_401(client):
    response = client.post(
        "/events",
        json=event_payload()
    )

    assert response.status_code == 401
def test_invalid_jwt_returns_401(client):
    response = client.post(
        "/events",
        json=event_payload(),
        headers={"Authorization": "Bearer invalid.token.value"}
    )

    assert response.status_code == 401
def test_expired_jwt_returns_401(client, monkeypatch):
    import jwt
    from datetime import datetime, timedelta, timezone
    import base64

    from app.core.config import settings

    test_secret = b"0123456789abcdef0123456789abcdef"

    monkeypatch.setattr(
        settings,
        "JWT_SECRET",
        base64.b64encode(test_secret).decode("utf-8")
    )

    expired_token = jwt.encode(
        {
            "userId": 101,
            "role": "USER",
            "exp": datetime.now(timezone.utc) - timedelta(minutes=5)
        },
        test_secret,
        algorithm="HS256"
    )

    response = client.post(
        "/events",
        json=event_payload(),
        headers={"Authorization": f"Bearer {expired_token}"}
    )

    assert response.status_code == 401