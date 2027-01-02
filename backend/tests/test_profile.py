import pytest
import sqlalchemy as sa
from fastapi.testclient import TestClient
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, Profile, get_db
from main import app

test_engine = sa.create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(bind=test_engine)

PROFILE_CREATE = {
    "username": "bloom_user",
    "display_name": "Bloom User",
    "alias": "Bloom",
    "bio": "Growing every day",
    "avatar": "avatar.png",
}
PROFILE_UPDATE = {
    "username": "bloom_user",
    "display_name": "Updated User",
    "alias": "Updated",
    "bio": "Still growing",
    "avatar": "new-avatar.png",
}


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
    response = client.post("/profiles", json=PROFILE_CREATE)
    assert response.status_code == 200
    return response.json()["profile_id"]


def test_create_profile(client):
    response = client.post("/profiles", json=PROFILE_CREATE)

    assert response.status_code == 200
    data = response.json()
    assert data["profile_id"] == 1
    assert data["username"] == "bloom_user"
    assert data["display_name"] == "Bloom User"
    assert data["alias"] == "Bloom"
    assert data["bio"] == "Growing every day"
    assert data["avatar"] == "avatar.png"
    assert data["created_at"] is not None
    assert data["updated_at"] is not None

    with TestingSessionLocal() as db:
        assert db.query(Profile).count() == 1


def test_create_profile_invalid_input(client):
    empty_response = client.post("/profiles", json={"username": ""})
    spaces_response = client.post("/profiles", json={"username": "   "})

    assert empty_response.status_code == 422
    assert spaces_response.status_code == 422


def test_get_profiles(client):
    create_profile(client)

    response = client.get("/profiles")

    assert response.status_code == 200
    assert len(response.json()) == 1
    assert response.json()[0]["username"] == "bloom_user"


def test_get_profile_by_id(client):
    profile_id = create_profile(client)

    response = client.get(f"/profile/{profile_id}")

    assert response.status_code == 200
    assert response.json()["profile_id"] == profile_id


def test_get_missing_profile(client):
    response = client.get("/profile/999")

    assert response.status_code == 404


def test_put_profile(client):
    profile_id = create_profile(client)

    response = client.put(f"/profile/{profile_id}", json=PROFILE_UPDATE)

    assert response.status_code == 200
    data = response.json()
    assert data["display_name"] == "Updated User"
    assert data["alias"] == "Updated"
    assert data["bio"] == "Still growing"
    assert data["avatar"] == "new-avatar.png"


def test_put_missing_profile(client):
    response = client.put("/profile/999", json=PROFILE_UPDATE)

    assert response.status_code == 404


def test_patch_profile(client):
    profile_id = create_profile(client)

    response = client.patch(
        f"/profile/{profile_id}",
        json={"display_name": "Patched User", "alias": "Patched"},
    )

    assert response.status_code == 200
    data = response.json()
    assert data["display_name"] == "Patched User"
    assert data["alias"] == "Patched"
    assert data["username"] == "bloom_user"
    assert data["bio"] == "Growing every day"


def test_patch_profile_invalid_username(client):
    profile_id = create_profile(client)

    response = client.patch(f"/profile/{profile_id}", json={"username": "   "})

    assert response.status_code == 422


def test_patch_missing_profile(client):
    response = client.patch("/profile/999", json={"alias": "Nobody"})

    assert response.status_code == 404
