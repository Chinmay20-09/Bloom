import pytest
import sqlalchemy as sa
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, UserSettings, get_db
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


def create_profile(client):
    response = client.post("/profiles", json={"username": "bloom_user"})
    assert response.status_code == 200
    return response.json()["profile_id"]


def create_settings(client, **overrides):
    payload = {
        "profile_id": create_profile(client),
        **overrides,
    }
    response = client.post("/settings", json=payload)
    assert response.status_code == 200
    return response.json()


def test_create_settings_defaults(client):
    profile_id = create_profile(client)

    response = client.post("/settings", json={"profile_id": profile_id})

    assert response.status_code == 200
    data = response.json()
    assert data["settings_id"] == 1
    assert data["profile_id"] == profile_id
    assert data["theme"] == "light"
    assert data["language"] == "en"
    assert data["reminders_enabled"] is True
    assert data["reminder_time"] == "09:00"
    assert data["water_reminder"] is True
    assert data["mood_reminder"] is True
    assert data["habit_reminder"] is True
    assert data["journal_reminder"] is True
    assert data["share_analytics"] is False
    assert data["profile_visibility"] == "private"

    with TestingSessionLocal() as db:
        assert db.query(UserSettings).count() == 1


def test_create_settings_missing_profile(client):
    response = client.post("/settings", json={"profile_id": 999})

    assert response.status_code == 404


def test_create_settings_duplicate_for_profile(client):
    profile_id = create_profile(client)
    first = client.post("/settings", json={"profile_id": profile_id})
    second = client.post("/settings", json={"profile_id": profile_id})

    assert first.status_code == 200
    assert second.status_code == 409


def test_create_settings_invalid_values(client):
    profile_id = create_profile(client)

    bad_time = client.post(
        "/settings",
        json={"profile_id": profile_id, "reminder_time": "25:00"},
    )
    bad_visibility = client.post(
        "/settings",
        json={"profile_id": profile_id, "profile_visibility": "everyone"},
    )

    assert bad_time.status_code == 422
    assert bad_visibility.status_code == 422


def test_get_settings(client):
    settings = create_settings(client)

    all_response = client.get("/settings")
    profile_response = client.get(
        "/settings", params={"profile_id": settings["profile_id"]}
    )
    id_response = client.get(f"/settings/{settings['settings_id']}")
    missing_profile_response = client.get(
        "/settings", params={"profile_id": 999}
    )

    assert all_response.status_code == 200
    assert all_response.json()["settings_id"] == settings["settings_id"]
    assert profile_response.status_code == 200
    assert profile_response.json()["profile_id"] == settings["profile_id"]
    assert id_response.status_code == 200
    assert id_response.json()["theme"] == "light"
    assert missing_profile_response.status_code == 404


def test_get_missing_settings(client):
    response = client.get("/settings/999")

    assert response.status_code == 404


def test_get_settings_when_none_exist(client):
    response = client.get("/settings")

    assert response.status_code == 404


def test_put_settings(client):
    settings = create_settings(client)

    response = client.put(
        f"/settings/{settings['settings_id']}",
        json={
            "theme": "dark",
            "language": "es",
            "reminders_enabled": False,
            "reminder_time": "20:30",
            "water_reminder": False,
            "mood_reminder": True,
            "habit_reminder": False,
            "journal_reminder": False,
            "share_analytics": True,
            "profile_visibility": "friends",
        },
    )

    assert response.status_code == 200
    data = response.json()
    assert data["theme"] == "dark"
    assert data["language"] == "es"
    assert data["reminders_enabled"] is False
    assert data["reminder_time"] == "20:30"
    assert data["water_reminder"] is False
    assert data["share_analytics"] is True
    assert data["profile_visibility"] == "friends"


def test_patch_settings(client):
    settings = create_settings(client)

    response = client.patch(
        f"/settings/{settings['settings_id']}",
        json={"theme": "dark", "language": "fr"},
    )

    assert response.status_code == 200
    data = response.json()
    assert data["theme"] == "dark"
    assert data["language"] == "fr"
    assert data["reminder_time"] == "09:00"
    assert data["profile_visibility"] == "private"


def test_patch_settings_invalid(client):
    settings = create_settings(client)

    response = client.patch(
        f"/settings/{settings['settings_id']}",
        json={"reminder_time": "9am"},
    )

    assert response.status_code == 422


def test_patch_missing_settings(client):
    response = client.patch("/settings/999", json={"theme": "dark"})

    assert response.status_code == 404


def test_update_reminder_configuration(client):
    settings = create_settings(client)

    response = client.patch(
        f"/settings/{settings['settings_id']}/reminders",
        json={
            "reminders_enabled": True,
            "reminder_time": "07:45",
            "water_reminder": False,
            "mood_reminder": False,
        },
    )

    assert response.status_code == 200
    data = response.json()
    assert data["reminder_time"] == "07:45"
    assert data["water_reminder"] is False
    assert data["mood_reminder"] is False
    assert data["habit_reminder"] is True

    invalid = client.patch(
        f"/settings/{settings['settings_id']}/reminders",
        json={"reminder_time": "99:99"},
    )
    assert invalid.status_code == 422


def test_update_privacy_preferences(client):
    settings = create_settings(client)

    response = client.patch(
        f"/settings/{settings['settings_id']}/privacy",
        json={"share_analytics": True, "profile_visibility": "public"},
    )

    assert response.status_code == 200
    data = response.json()
    assert data["share_analytics"] is True
    assert data["profile_visibility"] == "public"

    invalid = client.patch(
        f"/settings/{settings['settings_id']}/privacy",
        json={"profile_visibility": "everyone"},
    )
    assert invalid.status_code == 422


def test_settings_persist_across_sessions(client):
    settings = create_settings(client, theme="dark", reminder_time="18:00")

    with TestingSessionLocal() as db:
        stored = db.query(UserSettings).first()
        assert stored is not None
        assert stored.theme == "dark"
        assert stored.reminder_time == "18:00"

    response = client.get(f"/settings/{settings['settings_id']}")
    assert response.status_code == 200
    assert response.json()["theme"] == "dark"
