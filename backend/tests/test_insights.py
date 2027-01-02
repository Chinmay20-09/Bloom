from datetime import date

import pytest
import sqlalchemy as sa
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, Habit, Habitcomplete, Mood, Wellness, get_db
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


def seed_insight_data():
    with TestingSessionLocal() as db:
        db.add_all(
            [
                Mood(mood="happy", secondary_mood="amused", mood_date=date(2026, 12, 15)),
                Mood(mood="sad", secondary_mood="jealous", mood_date=date(2026, 12, 16)),
                Mood(mood="Joy", secondary_mood="Happy", mood_date=date(2026, 12, 16)),
            ]
        )

        daily_habit = Habit(
            title="Reading",
            details="Read daily",
            frequency_days=[0, 1, 2, 3, 4, 5, 6],
        )
        monday_habit = Habit(
            title="Weekly review",
            details="Review on Mondays",
            frequency_days=[0],
        )
        db.add_all([daily_habit, monday_habit])
        db.flush()

        db.add_all(
            [
                Habitcomplete(
                    habit_id=daily_habit.habit_id,
                    completed_date=date(2026, 12, 15),
                ),
                Habitcomplete(
                    habit_id=daily_habit.habit_id,
                    completed_date=date(2026, 12, 16),
                ),
            ]
        )

        db.add_all(
            [
                Wellness(wellness_type="water", value=8, log_date=date(2026, 12, 27)),
                Wellness(wellness_type="water", value=4, log_date=date(2026, 12, 28)),
                Wellness(wellness_type="sleep", value=7, log_date=date(2026, 12, 27)),
            ]
        )
        db.commit()


def test_mood_insights_averages_and_trends(client):
    seed_insight_data()

    response = client.get("/insights/moods")

    assert response.status_code == 200
    data = response.json()
    assert data["total_entries"] == 3
    assert data["average_score"] == 3.67
    assert data["distribution"] == {"happy": 1, "sad": 1, "Joy": 1}
    assert data["trend"] == [
        {"date": "2026-12-15", "average_score": 5.0, "count": 1},
        {"date": "2026-12-16", "average_score": 3.0, "count": 2},
    ]


def test_mood_insights_date_range(client):
    seed_insight_data()

    response = client.get(
        "/insights/moods",
        params={"start_date": "2026-12-16", "end_date": "2026-12-16"},
    )

    assert response.status_code == 200
    data = response.json()
    assert data["total_entries"] == 2
    assert data["average_score"] == 3.0
    assert len(data["trend"]) == 1


def test_insights_invalid_date_range(client):
    response = client.get(
        "/insights/moods",
        params={"start_date": "2026-12-20", "end_date": "2026-12-01"},
    )

    assert response.status_code == 400


def test_habit_insights_completion_rates(client):
    seed_insight_data()

    response = client.get(
        "/insights/habits",
        params={"start_date": "2026-12-14", "end_date": "2026-12-16"},
    )

    assert response.status_code == 200
    data = response.json()
    # 2026-12-14 is a Monday; the range covers 3 calendar days.
    assert data["total_scheduled"] == 4
    assert data["total_completed"] == 2
    assert data["completion_rate"] == 50.0

    rates = {habit["title"]: habit for habit in data["habits"]}
    assert rates["Reading"]["scheduled_days"] == 3
    assert rates["Reading"]["completed_days"] == 2
    assert rates["Reading"]["completion_rate"] == 66.67
    assert rates["Weekly review"]["scheduled_days"] == 1
    assert rates["Weekly review"]["completed_days"] == 0
    assert rates["Weekly review"]["completion_rate"] == 0.0


def test_wellness_insights_summaries(client):
    seed_insight_data()

    response = client.get(
        "/insights/wellness",
        params={"start_date": "2026-12-27", "end_date": "2026-12-28"},
    )

    assert response.status_code == 200
    data = response.json()
    assert data["total_logs"] == 3

    summaries = {item["wellness_type"]: item for item in data["by_type"]}
    assert summaries["water"]["count"] == 2
    assert summaries["water"]["total"] == 12
    assert summaries["water"]["average"] == 6.0
    assert summaries["water"]["latest"] == 4
    assert summaries["sleep"]["count"] == 1
    assert summaries["sleep"]["average"] == 7.0
    assert summaries["sleep"]["latest"] == 7
    assert summaries["movement"]["count"] == 0
    assert summaries["movement"]["average"] is None
    assert summaries["movement"]["latest"] is None


def test_insights_summary_combines_all_sections(client):
    seed_insight_data()

    response = client.get(
        "/insights",
        params={"start_date": "2026-12-15", "end_date": "2026-12-16"},
    )

    assert response.status_code == 200
    data = response.json()
    assert data["moods"]["total_entries"] == 3
    assert data["habits"]["total_completed"] == 2
    assert data["wellness"]["total_logs"] == 0


def test_insights_empty_database(client):
    mood_response = client.get("/insights/moods")
    habit_response = client.get("/insights/habits")
    wellness_response = client.get("/insights/wellness")

    assert mood_response.status_code == 200
    assert mood_response.json()["total_entries"] == 0
    assert mood_response.json()["average_score"] is None
    assert mood_response.json()["trend"] == []
    assert habit_response.status_code == 200
    assert habit_response.json()["completion_rate"] == 0.0
    assert habit_response.json()["habits"] == []
    assert wellness_response.status_code == 200
    assert wellness_response.json()["total_logs"] == 0
