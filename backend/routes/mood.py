"Take mood from Bloom.db of Mood table and return as Integer value for graph purposes."

from datetime import date
from typing import Literal

import sqlalchemy as sa
from app.database import Mood, get_db
from app.schemas import MoodCreate, MoodResponse
from fastapi import APIRouter, Depends
from routes.growth import add_growth
from sqlalchemy.orm import Session

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)


@router.post("/moods", response_model=MoodResponse)
def create_mood(mood: MoodCreate, db: Session = DB_DEPENDENCY):

    new_mood = Mood(
        mood=mood.mood,
        secondary_mood=mood.secondary_mood,
        note=mood.note,
        mood_date=mood.mood_date,
    )
    db.add(new_mood)
    add_growth(db, "mood", mood.mood_date)
    db.commit()
    db.refresh(new_mood)

    return new_mood


@router.get("/moods", response_model=list[MoodResponse])
def get_mood(
    view: Literal["all", "daily"] = "all",
    date_filter: date | None = None,
    db: Session = DB_DEPENDENCY,
):

    query = db.query(Mood)

    if date_filter:
        query = query.filter(Mood.mood_date == date_filter)

    if view == "daily":
        latest_ids = sa.select(sa.func.max(Mood.mood_id)).group_by(Mood.mood_date)
        query = query.filter(Mood.mood_id.in_(latest_ids))

    return query.order_by(Mood.mood_date.asc()).all()
