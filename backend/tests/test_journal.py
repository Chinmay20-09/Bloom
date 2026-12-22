import pytest
import sqlalchemy as sa
from app.database import (
    Base,
    get_db,
)
from fastapi.testclient import TestClient
from main import app
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

input_data = {
    "title": "My day",
    "content": "Today was productive.",
    "mood": "Mostly good",
    "img": "image.jpg",
}
modified_input_data = {
    "title": "My day",
    "content": "Today was happy",
    "mood": "A little difficult",
    "img": "image.jpg",
}


@pytest.fixture
def client():
    Base.metadata.create_all(bind=test_engine)

    app.dependency_overrides[get_db] = override_db

    with TestClient(app) as test_client:
        try:
            yield test_client
        finally:
            app.dependency_overrides.pop(get_db, None)
            Base.metadata.drop_all(bind=test_engine)


def override_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


test_engine = sa.create_engine(
    "sqlite://",
    echo=True,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(test_engine)


def create_journal(client):
    response = client.post("/journals", json=input_data)
    assert response.status_code == 200


def get_journal_id(client):
    response = client.get("/journals", params={"p": "My day"})
    assert response.status_code == 200

    journals = response.json()
    assert len(journals) > 0

    return journals[0]["journal_id"]


def test_put_journal(client):
    # Create journal
    create_journal(client)
    journal_id = get_journal_id(client)

    # Store original creation timestamp
    response = client.get("/journals")
    journals = response.json()
    original = next(j for j in journals if j["journal_id"] == journal_id)
    original_created_at = original["created_at"]

    # PUT request
    response = client.put(
        f"/journal/{journal_id}",
        json=modified_input_data,
    )
    assert response.status_code == 200

    # Verify updated journal
    response = client.get("/journals")
    assert response.status_code == 200
    journals = response.json()

    updated = next(j for j in journals if j["journal_id"] == journal_id)

    assert updated["title"] == "My day"
    assert updated["content"] == "Today was happy"
    assert updated["mood"] == "A little difficult"
    assert updated["img"] == "image.jpg"

    # Verify creation timestamp remains unchanged
    assert updated["created_at"] == original_created_at


def test_patch_journal(client):
    create_journal(client)
    journal_id = get_journal_id(client)

    response = client.patch(
        f"/journal/{journal_id}",
        json={"mood": "Very good"},
    )
    assert response.status_code == 200

    response = client.get("/journals")
    journals = response.json()

    updated = next(j for j in journals if j["journal_id"] == journal_id)

    assert updated["mood"] == "Very good"
    assert updated["content"] == "Today was productive."


def test_delete_journal(client):
    create_journal(client)
    journal_id = get_journal_id(client)

    response = client.delete(f"/journal/{journal_id}")
    assert response.status_code == 200

    response = client.get("/journals")
    assert response.status_code == 200
    assert response.json() == []
