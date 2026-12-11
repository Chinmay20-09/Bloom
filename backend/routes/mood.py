"Take mood from Bloom.db of Mood table and return as Integer value for graph purposes."

from app.database import Mood, get_db
from app.schemas import MoodCreate
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

router = APIRouter()


@router.post("/moods")
def create_mood(mood: MoodCreate, db: Session = Depends(get_db)):  # noqa: B008
    new_mood = Mood(mood=mood.mood)
    db.add(new_mood)
    db.commit()
    db.refresh(new_mood)

    return {"message": "Mood added successfully"}


@router.get("/moods")
def get_moods(db: Session = Depends(get_db)):  # noqa: B008
    moods = db.query(Mood).all()
    return [{"mood": mood.mood, "created_at": mood.created_at} for mood in moods]
