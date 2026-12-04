from fastapi.testclient import TestClient

from app.main import app


def test_hello_returns_message_and_count():
    with TestClient(app) as client:
        response = client.get("/api/hello")
    assert response.status_code == 200
    body = response.json()
    assert body["message"] == "Hello from the backend"
    assert isinstance(body["expenses"], int)
