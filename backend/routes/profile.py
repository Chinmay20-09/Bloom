from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import Profile, get_db
from app.schemas import ProfileCreate, ProfileResponse, ProfileUpdate

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)


@router.get("/profiles", response_model=list[ProfileResponse])
def get_profiles(db: Session = DB_DEPENDENCY):
    return db.query(Profile).order_by(Profile.profile_id.asc()).all()


@router.get("/profile/{profile_id}", response_model=ProfileResponse)
def get_profile(profile_id: int, db: Session = DB_DEPENDENCY):
    profile = (
        db.query(Profile).filter(Profile.profile_id == profile_id).first()
    )
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return profile


@router.post("/profiles", response_model=ProfileResponse)
def create_profile(profile: ProfileCreate, db: Session = DB_DEPENDENCY):
    new_profile = Profile(
        username=profile.username.strip(),
        display_name=profile.display_name,
        alias=profile.alias,
        bio=profile.bio,
        avatar=profile.avatar,
    )
    if not new_profile.username:
        raise HTTPException(status_code=422, detail="Username cannot be empty")
    db.add(new_profile)
    db.commit()
    db.refresh(new_profile)
    return new_profile


@router.put("/profile/{profile_id}", response_model=ProfileResponse)
def change_profile(
    profile_id: int, profile: ProfileCreate, db: Session = DB_DEPENDENCY
):
    modified_profile = (
        db.query(Profile).filter(Profile.profile_id == profile_id).first()
    )
    if not modified_profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    username = profile.username.strip()
    if not username:
        raise HTTPException(status_code=422, detail="Username cannot be empty")

    modified_profile.username = username
    modified_profile.display_name = profile.display_name
    modified_profile.alias = profile.alias
    modified_profile.bio = profile.bio
    modified_profile.avatar = profile.avatar
    db.commit()
    db.refresh(modified_profile)
    return modified_profile


@router.patch("/profile/{profile_id}", response_model=ProfileResponse)
def modify_profile(
    profile_id: int, profile: ProfileUpdate, db: Session = DB_DEPENDENCY
):
    modified_entry = (
        db.query(Profile).filter(Profile.profile_id == profile_id).first()
    )
    if not modified_entry:
        raise HTTPException(status_code=404, detail="Profile not found")

    updates = profile.model_dump(exclude_unset=True)
    if "username" in updates and updates["username"] is not None:
        updates["username"] = updates["username"].strip()
        if not updates["username"]:
            raise HTTPException(
                status_code=422, detail="Username cannot be empty"
            )

    for field, value in updates.items():
        setattr(modified_entry, field, value)
    db.commit()
    db.refresh(modified_entry)
    return modified_entry
