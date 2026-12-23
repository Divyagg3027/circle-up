def test_health_check(client):
    response = client.get("/health")

    assert response.status_code == 200

    assert response.json() == {
        "service": "group-service",
        "status": "healthy",
    }