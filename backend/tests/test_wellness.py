from datetime import date

import pytest
import sqlalchemy as sa
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, Wellness, get_db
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


def test_create_and_list_wellness(client):
    response = client.post(
        "/wellness/water",
        json=TestData.WELLNESS_WATER,
    )

    assert response.status_code == 200
    assert response.json()["wellness_type"] == "water"
    assert response.json()["value"] == 8

    list_response = client.get("/wellness", params={"p": "2026-12-27"})
    assert list_response.status_code == 200
    assert len(list_response.json()) == 1
    growth = client.get("/growth").json()
    assert len(growth) == 1
    assert growth[0]["activity_type"] == "water"
    assert growth[0]["point_awareded"] == 3


def test_list_wellness_values_by_type(client):
    with TestingSessionLocal() as db:
        db.add(
            Wellness(
                wellness_type=TestData.WELLNESS_WATER["wellness_type"],
                value=TestData.WELLNESS_WATER["value"],
                log_date=date.fromisoformat(TestData.WELLNESS_WATER["log_date"]),
            )
        )
        db.commit()

    response = client.get("/wellness/water")

    assert response.status_code == 200
    assert response.json() == [TestData.WELLNESS_WATER["value"]]
