import pytest
import sqlalchemy as sa
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import (
    Base,
    get_db,
)
from main import app
from tests.main import TestData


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
    response = client.post("/moods", json=TestData.MOOD_FIRST)
    assert response.status_code == 200
    response = client.post("/moods", json=TestData.MOOD_SECOND)
    assert response.status_code == 200


def test_post_moods(client):
    create_moods(client)

    response = client.get("/moods")
    print(response.status_code)
    print(response.json())
    assert response.status_code == 200

    moods = response.json()
    assert len(moods) == 2
    growth = client.get("/growth").json()
    assert len(growth) == 1
    assert growth[0]["activity_type"] == "mood"
    assert growth[0]["point_awareded"] == 5


def test_get_all_moods(client):
    create_moods(client)

    response = client.get("/moods", params={"view": "all"})
    print(response.status_code)
    print(response.json())
    assert response.status_code == 200

    moods = response.json()

    assert len(moods) == 2
    assert {m["mood"] for m in moods} == {
        TestData.MOOD_FIRST["mood"],
        TestData.MOOD_SECOND["mood"],
    }


def test_get_daily_moods(client):
    create_moods(client)

    response = client.get("/moods", params={"view": "daily"})
    print(response.status_code)
    print(response.json())
    assert response.status_code == 200

    moods = response.json()

    assert len(moods) == 1
    assert moods[0]["mood"] == TestData.MOOD_SECOND["mood"]


def test_get_moods_by_date(client):
    create_moods(client)

    response = client.get(
        "/moods",
        params={"date_filter": TestData.MOOD_FIRST["mood_date"]},
    )
    print(response.status_code)
    print(response.json())
    assert response.status_code == 200

    moods = response.json()

    assert len(moods) == 2
    assert {m["mood"] for m in moods} == {
        TestData.MOOD_FIRST["mood"],
        TestData.MOOD_SECOND["mood"],
    }
