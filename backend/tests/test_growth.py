from datetime import date

import pytest
import sqlalchemy as sa
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, Growth, get_db
from main import app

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
                journal_point=True,
                mood_point=False,
                habit_point=True,
                wellness_point=8,
                date=date(2026, 12, 27),
            )
        )
        db.commit()

    response = client.get("/growth")
    filtered_response = client.get("/growth", params={"p": "2026-12-27"})

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["date"] == "2026-12-27"
    assert response.json()[0]["wellness_point"] == 8
    assert filtered_response.status_code == 200
    assert len(filtered_response.json()) == 1
