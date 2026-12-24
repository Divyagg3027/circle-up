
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


def test_create_event(client):
    creator_id = str(uuid4())

    response = client.post(
        "/events",
        json=event_payload(),
        headers={"X-User-ID": creator_id}
    )

    assert response.status_code == 201

    data = response.json()

    assert data["title"] == "CircleUp Team Meetup"
    assert data["creator_id"] == creator_id
    assert data["status"] == "upcoming"


def test_get_event(client):
    creator_id = str(uuid4())

    create_response = client.post(
        "/events",
        json=event_payload(),
        headers={"X-User-ID": creator_id}
    )

    event_id = create_response.json()["id"]

    response = client.get(f"/events/{event_id}")

    assert response.status_code == 200
    assert response.json()["id"] == event_id


def test_list_events(client):
    creator_id = str(uuid4())

    for _ in range(2):
        client.post(
            "/events",
            json=event_payload(),
            headers={"X-User-ID": creator_id}
        )

    response = client.get("/events")

    assert response.status_code == 200
    assert len(response.json()) == 2


def test_update_event(client):
    creator_id = str(uuid4())

    create_response = client.post(
        "/events",
        json=event_payload(),
        headers={"X-User-ID": creator_id}
    )

    event_id = create_response.json()["id"]

    response = client.patch(
        f"/events/{event_id}",
        json={"title": "Updated CircleUp Meetup"}
    )

    assert response.status_code == 200
    assert response.json()["title"] == "Updated CircleUp Meetup"


def test_delete_event(client):
    creator_id = str(uuid4())

    create_response = client.post(
        "/events",
        json=event_payload(),
        headers={"X-User-ID": creator_id}
    )

    event_id = create_response.json()["id"]

    response = client.delete(f"/events/{event_id}")

    assert response.status_code == 204

    get_response = client.get(f"/events/{event_id}")

    assert get_response.status_code == 404


def test_get_nonexistent_event(client):
    response = client.get(f"/events/{uuid4()}")

    assert response.status_code == 404


def test_create_event_with_invalid_time(client):
    start_time = datetime.now(timezone.utc) + timedelta(days=2)

    payload = {
        "title": "Invalid Event",
        "start_time": start_time.isoformat(),
        "end_time": (start_time - timedelta(hours=1)).isoformat()
    }

    response = client.post(
        "/events",
        json=payload,
        headers={"X-User-ID": str(uuid4())}
    )

    assert response.status_code == 422
