from datetime import date

import pytest
import sqlalchemy as sa
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, Growth, get_db
from main import app
from tests.main import TestData

test_engine = sa.create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(bind=test_engine)


def override_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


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


def test_list_growth_entries(client):
    with TestingSessionLocal() as db:
        db.add(
            Growth(
                **{
                    **TestData.GROWTH_JOURNAL,
                    "date": date.fromisoformat(TestData.GROWTH_JOURNAL["date"]),
                }
            )
        )
        db.commit()

    response = client.get("/growth")
    filtered_response = client.get("/growth", params={"p": "2026-12-27"})

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["date"] == TestData.GROWTH_JOURNAL["date"]
    assert response.json()[0]["activity_type"] == "journal"
    assert response.json()[0]["point_awareded"] == 10
    assert response.json()[0]["current_point"] == 10
    assert filtered_response.status_code == 200
    assert len(filtered_response.json()) == 1


def test_create_growth_awards_points_once(client):
    response = client.post("/growth", json=TestData.GROWTH_CREATE)
    duplicate_response = client.post("/growth", json=TestData.GROWTH_CREATE)
    second_activity_response = client.post("/growth", json=TestData.GROWTH_MOOD)

    assert response.status_code == 200
    assert response.json()["activity_type"] == "journal"
    assert response.json()["point_awareded"] == 10
    assert response.json()["current_point"] == 10
    assert duplicate_response.status_code == 200
    assert duplicate_response.json()["growth_id"] == response.json()["growth_id"]
    assert second_activity_response.status_code == 200
    assert second_activity_response.json()["activity_type"] == "mood"
    assert second_activity_response.json()["point_awareded"] == 5
    assert second_activity_response.json()["current_point"] == 15
