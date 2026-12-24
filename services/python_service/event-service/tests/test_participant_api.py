from uuid import uuid4

from app.models.event_participant import ParticipantStatus


def create_test_event(client):
    creator_id = uuid4()

    response = client.post(
        "/events",
        headers={"X-User-ID": str(creator_id)},
        json={
            "title": "Participant Test Event",
            "description": "Testing participants",
            "location": "Coimbatore",
            "start_time": "2027-01-10T10:00:00+05:30",
            "end_time": "2027-01-10T12:00:00+05:30"
        }
    )

    assert response.status_code == 201
    return response.json()["id"]


def test_join_event(client):
    event_id = create_test_event(client)
    user_id = uuid4()

    response = client.post(
        f"/events/{event_id}/participants",
        headers={"X-User-ID": str(user_id)}
    )

    assert response.status_code == 201
    assert response.json()["event_id"] == event_id
    assert response.json()["user_id"] == str(user_id)
    assert response.json()["status"] == ParticipantStatus.JOINED.value


def test_duplicate_join_event(client):
    event_id = create_test_event(client)
    user_id = uuid4()

    headers = {"X-User-ID": str(user_id)}

    first_response = client.post(
        f"/events/{event_id}/participants",
        headers=headers
    )

    second_response = client.post(
        f"/events/{event_id}/participants",
        headers=headers
    )

    assert first_response.status_code == 201
    assert second_response.status_code == 409


def test_list_event_participants(client):
    event_id = create_test_event(client)
    user_id = uuid4()

    client.post(
        f"/events/{event_id}/participants",
        headers={"X-User-ID": str(user_id)}
    )

    response = client.get(
        f"/events/{event_id}/participants"
    )

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["user_id"] == str(user_id)


def test_cancel_participation(client):
    event_id = create_test_event(client)
    user_id = uuid4()

    headers = {"X-User-ID": str(user_id)}

    join_response = client.post(
        f"/events/{event_id}/participants",
        headers=headers
    )

    assert join_response.status_code == 201

    cancel_response = client.delete(
        f"/events/{event_id}/participants/me",
        headers=headers
    )

    assert cancel_response.status_code == 204


def test_rejoin_cancelled_event(client):
    event_id = create_test_event(client)
    user_id = uuid4()

    headers = {"X-User-ID": str(user_id)}

    client.post(
        f"/events/{event_id}/participants",
        headers=headers
    )

    client.delete(
        f"/events/{event_id}/participants/me",
        headers=headers
    )

    rejoin_response = client.post(
        f"/events/{event_id}/participants",
        headers=headers
    )

    assert rejoin_response.status_code == 201
    assert rejoin_response.json()["status"] == ParticipantStatus.JOINED.value