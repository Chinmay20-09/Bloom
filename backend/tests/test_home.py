import pytest
import sqlalchemy as sa
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import (
    Base,
    Growth,
    Habit,
    Habitcomplete,
    Mood,
    Wellness,
    get_db,
)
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


def seed_home_data():
    from datetime import date

    target = date(2026, 12, 15)  # Tuesday (weekday 1)
    with TestingSessionLocal() as db:
        db.add(
            Mood(
                mood="Joy",
                secondary_mood="Happy",
                note="Great day",
                mood_date=target,
            )
        )
        db.add_all(
            [
                Wellness(wellness_type="water", value=8, log_date=target),
                Wellness(wellness_type="sleep", value=7, log_date=target),
            ]
        )

        tuesday_habit = Habit(
            title="Reading",
            details="Read daily",
            frequency_days=[1],
        )
        monday_habit = Habit(
            title="Weekly review",
            details="Review on Mondays",
            frequency_days=[0],
        )
        db.add_all([tuesday_habit, monday_habit])
        db.flush()

        db.add(
            Habitcomplete(
                habit_id=tuesday_habit.habit_id,
                completed_date=target,
            )
        )
        db.add(
            Growth(
                activity_type="journal",
                point_awareded=10,
                date=target,
                current_point=10,
            )
        )
        db.add(
            Growth(
                activity_type="mood",
                point_awareded=5,
                date=target,
                current_point=15,
            )
        )
        db.commit()


def test_home_summary(client):
    seed_home_data()

    response = client.get("/home", params={"day": "2026-12-15"})

    assert response.status_code == 200
    data = response.json()
    assert data["date"] == "2026-12-15"
    assert data["mood"]["mood"] == "Joy"
    assert data["mood"]["note"] == "Great day"
    assert data["habits"]["total"] == 1
    assert data["habits"]["completed"] == 1
    assert data["habits"]["habits"] == [
        {"habit_id": 1, "title": "Reading", "completed": True}
    ]
    assert len(data["wellness"]) == 2
    assert {item["wellness_type"] for item in data["wellness"]} == {
        "water",
        "sleep",
    }
    assert data["plant"]["total_points"] == 15
    assert data["plant"]["stage"]["stage"] == 1
    assert data["plant"]["stage"]["name"] == "Seed"
    assert data["plant"]["progress_percentage"] == 75.0
    assert data["plant"]["points_to_next_stage"] == 5


def test_home_summary_defaults_to_today(client):
    response = client.get("/home")

    assert response.status_code == 200
    data = response.json()
    from datetime import date

    assert data["date"] == date.today().isoformat()


def test_home_summary_empty_day(client):
    seed_home_data()

    response = client.get("/home", params={"day": "2026-12-20"})

    assert response.status_code == 200
    data = response.json()
    assert data["mood"] is None
    assert data["wellness"] == []
    # 2026-12-20 is a Sunday; neither seeded habit runs on Sunday.
    assert data["habits"] == {"total": 0, "completed": 0, "habits": []}
    assert data["plant"]["total_points"] == 15


def test_home_summary_no_data(client):
    response = client.get("/home", params={"day": "2026-01-01"})

    assert response.status_code == 200
    data = response.json()
    assert data["mood"] is None
    assert len(data["wellness"]) == 0
    assert data["plant"] == {
        "total_points": 0,
        "stage": {
            "stage": 1,
            "name": "Seed",
            "message": "Every beautiful thing begins somewhere.",
        },
        "progress_percentage": 0.0,
        "points_to_next_stage": 20,
    }


@pytest.mark.parametrize(
    ("points", "stage"),
    [
        (0, 1),
        (19, 1),
        (20, 2),
        (49, 2),
        (50, 3),
        (99, 3),
        (100, 4),
        (179, 4),
        (180, 5),
        (500, 5),
    ],
)
def test_user_stages_boundaries(client, points, stage):
    response = client.get("/user/stages", params={"p": points})

    assert response.status_code == 200
    assert response.json()[0]["stage"] == stage
