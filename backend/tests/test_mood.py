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

input_data_1 = {"mood_id": 1, "mood": "happy", "mood_date": "2026-12-15"}
modified_input_data = {"mood_id": 2, "mood": "sad", "mood_date": "2026-12-15"}
input_data_2 = {"mood_id": 1, "mood": "anxiety", "mood_date": "2026-12-16"}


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


def create_moods(client):
    response = client.post("/moods", json=input_data_1)
    assert response.status_code == 200
    response = client.post("/moods", json=modified_input_data)
    assert response.status_code == 200


def test_post_moods(client):
    create_moods(client)

    response = client.get("/moods")
    assert response.status_code == 200

    moods = response.json()
    assert len(moods) == 2


def test_get_all_moods(client):
    create_moods(client)

    response = client.get("/moods", params={"view": "all"})
    assert response.status_code == 200

    moods = response.json()

    assert len(moods) == 2
    assert {m["mood"] for m in moods} == {"sad", "happy"}


def test_get_daily_moods(client):
    create_moods(client)

    response = client.get("/moods", params={"view": "daily"})
    assert response.status_code == 200

    moods = response.json()

    assert len(moods) == 1
    assert moods[0]["mood"] == "sad"


def test_get_moods_by_date(client):
    create_moods(client)

    response = client.get(
        "/moods",
        params={"date_filter": "2026-12-15"},
    )
    assert response.status_code == 200

    moods = response.json()

    assert len(moods) == 2
    assert {m["mood"] for m in moods} == {"sad", "happy"}
