from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import Profile, UserSettings, get_db
from app.schemas import (
    PrivacySettings,
    ReminderSettings,
    SettingsCreate,
    SettingsResponse,
    SettingsUpdate,
)

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)


def get_settings_or_404(settings_id: int, db: Session) -> UserSettings:
    settings = (
        db.query(UserSettings)
        .filter(UserSettings.settings_id == settings_id)
        .first()
    )
    if not settings:
        raise HTTPException(status_code=404, detail="Settings not found")
    return settings


@router.get("/settings", response_model=SettingsResponse)
def get_settings(
    profile_id: int | None = Query(default=None),
    db: Session = DB_DEPENDENCY,
):
    query = db.query(UserSettings)
    if profile_id is not None:
        query = query.filter(UserSettings.profile_id == profile_id)
    settings = query.order_by(UserSettings.settings_id.asc()).first()
    if not settings:
        raise HTTPException(status_code=404, detail="Settings not found")
    return settings


@router.get("/settings/{settings_id}", response_model=SettingsResponse)
def get_settings_by_id(settings_id: int, db: Session = DB_DEPENDENCY):
    return get_settings_or_404(settings_id, db)


@router.post("/settings", response_model=SettingsResponse)
def create_settings(settings: SettingsCreate, db: Session = DB_DEPENDENCY):
    if settings.profile_id is not None:
        profile = (
            db.query(Profile)
            .filter(Profile.profile_id == settings.profile_id)
            .first()
        )
        if not profile:
            raise HTTPException(status_code=404, detail="Profile not found")
        existing = (
            db.query(UserSettings)
            .filter(UserSettings.profile_id == settings.profile_id)
            .first()
        )
        if existing:
            raise HTTPException(
                status_code=409,
                detail="Settings already exist for this profile",
            )

    new_settings = UserSettings(**settings.model_dump())
    db.add(new_settings)
    db.commit()
    db.refresh(new_settings)
    return new_settings


@router.put("/settings/{settings_id}", response_model=SettingsResponse)
def change_settings(
    settings_id: int, settings: SettingsCreate, db: Session = DB_DEPENDENCY
):
    modified_settings = get_settings_or_404(settings_id, db)
    updates = settings.model_dump(exclude={"profile_id"})
    for field, value in updates.items():
        setattr(modified_settings, field, value)
    db.commit()
    db.refresh(modified_settings)
    return modified_settings


@router.patch("/settings/{settings_id}", response_model=SettingsResponse)
def modify_settings(
    settings_id: int, settings: SettingsUpdate, db: Session = DB_DEPENDENCY
):
    modified_settings = get_settings_or_404(settings_id, db)
    updates = settings.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(modified_settings, field, value)
    db.commit()
    db.refresh(modified_settings)
    return modified_settings


@router.patch("/settings/{settings_id}/reminders", response_model=SettingsResponse)
def update_reminders(
    settings_id: int, reminders: ReminderSettings, db: Session = DB_DEPENDENCY
):
    modified_settings = get_settings_or_404(settings_id, db)
    updates = reminders.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(modified_settings, field, value)
    db.commit()
    db.refresh(modified_settings)
    return modified_settings


@router.patch("/settings/{settings_id}/privacy", response_model=SettingsResponse)
def update_privacy(
    settings_id: int, privacy: PrivacySettings, db: Session = DB_DEPENDENCY
):
    modified_settings = get_settings_or_404(settings_id, db)
    updates = privacy.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(modified_settings, field, value)
    db.commit()
    db.refresh(modified_settings)
    return modified_settings
