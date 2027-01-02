import pytest
import sqlalchemy as sa
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, Habit, Habitcomplete, get_db
from main import app
from tests.main import TestData

# -------------------------
# Test database
# -------------------------

test_engine = sa.create_engine(
    "sqlite://",
    echo=True,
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


# -------------------------
# Test data
# -------------------------

# -------------------------
# Helper functions
# -------------------------


def create_habit(client):
    response = client.post("/habits", json=TestData.HABIT_CREATE)
    assert response.status_code == 200


def get_habit_id():
    with TestingSessionLocal() as db:
        habit = db.query(Habit).first()
        assert habit is not None
        return habit.habit_id


def create_completion(client):
    create_habit(client)
    habit_id = get_habit_id()

    response = client.post(
        f"/habit/{habit_id}/streak",
        json=TestData.HABIT_COMPLETION,
    )
    assert response.status_code == 200

    return habit_id


# -------------------------
# CREATE tests
# -------------------------


def test_create_habit(client):
    response = client.post("/habits", json=TestData.HABIT_CREATE)

    assert response.status_code == 200
    assert response.json() == {"message": "habit created"}

    with TestingSessionLocal() as db:
        habit = db.query(Habit).first()
        assert habit is not None
        assert habit.title == TestData.HABIT_CREATE["title"]
        assert habit.frequency_days == [0, 1, 2, 3, 4, 5, 6]


# -------------------------
# READ tests
# -------------------------


def test_get_all_habits(client):
    create_habit(client)

    response = client.get("/habits")

    assert response.status_code == 200
    habits = response.json()

    assert len(habits) == 1
    assert habits[0]["title"] == "Reading"


def test_search_habits(client):
    create_habit(client)

    response = client.get("/habits", params={"p": "Read"})

    assert response.status_code == 200
    assert len(response.json()) == 1


def test_get_habit_by_id(client):
    create_habit(client)
    habit_id = get_habit_id()

    response = client.get(f"/habit/{habit_id}")

    assert response.status_code == 200
    assert response.json()["habit_id"] == habit_id
    assert response.json()["title"] == "Reading"


def test_get_missing_habit(client):
    response = client.get("/habit/999")

    assert response.status_code == 404


def test_search_nonexistent_habit(client):
    create_habit(client)

    response = client.get("/habits", params={"p": "Swimming"})

    assert response.status_code == 200
    assert response.json() == []


# -------------------------
# PUT tests
# -------------------------


def test_put_habit(client):
    create_habit(client)
    habit_id = get_habit_id()

    response = client.put(
        f"/habit/{habit_id}",
        json=TestData.HABIT_UPDATE,
    )

    assert response.status_code == 200

    with TestingSessionLocal() as db:
        habit = db.query(Habit).filter(Habit.habit_id == habit_id).first()
        assert habit is not None

        assert habit.title == TestData.HABIT_UPDATE["title"]
        assert habit.details == TestData.HABIT_UPDATE["details"]
        assert habit.frequency_days == [0, 1, 2, 4]


def test_put_invalid_habit(client):
    response = client.put(
        "/habit/999",
        json=TestData.HABIT_UPDATE,
    )

    assert response.status_code == 404


# -------------------------
# PATCH tests
# -------------------------


def test_patch_habit(client):
    create_habit(client)
    habit_id = get_habit_id()

    response = client.patch(
        f"/habit/{habit_id}",
        json={"title": "Morning Reading"},
    )

    assert response.status_code == 200

    with TestingSessionLocal() as db:
        habit = db.query(Habit).filter(Habit.habit_id == habit_id).first()
        assert habit is not None

        assert habit.title == "Morning Reading"
        assert habit.details == TestData.HABIT_CREATE["details"]


def test_patch_invalid_habit(client):
    response = client.patch(
        "/habit/999",
        json={"title": "New title"},
    )

    assert response.status_code == 404


# -------------------------
# DELETE tests
# -------------------------


def test_delete_habit(client):
    create_habit(client)
    habit_id = get_habit_id()

    response = client.delete(f"/habit/{habit_id}")

    assert response.status_code == 200

    with TestingSessionLocal() as db:
        habit = db.query(Habit).filter(Habit.habit_id == habit_id).first()

        assert habit is None


def test_delete_invalid_habit(client):
    response = client.delete("/habit/999")

    assert response.status_code == 404


# -------------------------
# COMPLETION tests
# -------------------------


def test_post_completion(client):
    habit_id = create_completion(client)

    with TestingSessionLocal() as db:
        completions = (
            db.query(Habitcomplete).filter(Habitcomplete.habit_id == habit_id).all()
        )

    assert len(completions) == 1
    from datetime import date

    assert completions[0].completed_date == date.fromisoformat(
        TestData.HABIT_COMPLETION["completed_date"]
    )
    assert completions[0].habit_id == habit_id
    growth = client.get("/growth").json()
    assert len(growth) == 1
    assert growth[0]["activity_type"] == "habit"
    assert growth[0]["point_awareded"] == 5


def test_completion_invalid_habit(client):
    response = client.post(
        "/habit/999/streak",
        json=TestData.HABIT_COMPLETION,
    )

    assert response.status_code == 404


def test_get_completion_history(client):
    habit_id = create_completion(client)

    response = client.get(f"/habit/{habit_id}/history")

    assert response.status_code == 200

    history = response.json()
    assert len(history) == 1
    assert history[0]["completed_date"] == "2026-12-15"


def test_history_invalid_habit(client):
    response = client.get("/habit/999/history")

    assert response.status_code == 404


def test_duplicate_completion(client):
    habit_id = create_completion(client)

    response = client.post(
        f"/habit/{habit_id}/streak",
        json=TestData.HABIT_COMPLETION,
    )

    assert response.status_code == 409


def test_get_current_streak(client):
    create_habit(client)
    habit_id = get_habit_id()

    response = client.get(f"/habit/{habit_id}/streak")

    assert response.status_code == 200
    assert response.json() == {"current_streak": 0, "longest_streak": 0}


def test_current_streak_invalid_habit(client):
    response = client.get("/habit/999/streak")

    assert response.status_code == 404
