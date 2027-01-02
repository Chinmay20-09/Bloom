from datetime import date

import sqlalchemy as sa
from app.database import Growth, get_db
from app.schemas import GrowthCreate, GrowthResponse
from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)

GROWTH_POINTS = {
    "mood": 5,
    "journal": 10,
    "habit": 5,
    "activity": 5,
    "sleep": 3,
    "water": 3,
    "movement": 5,
    "excercise": 5,
    "phone_use": 3,
}


def add_growth(db: Session, activity_type: str, activity_date: date) -> Growth:
    existing_growth = (
        db.query(Growth)
        .filter(
            Growth.activity_type == activity_type,
            Growth.date == activity_date,
        )
        .first()
    )
    if existing_growth:
        return existing_growth

    latest_points = (
        db.query(Growth.current_point).order_by(Growth.growth_id.desc()).first()
    )
    previous_total = latest_points[0] if latest_points else 0
    points_awarded = GROWTH_POINTS.get(activity_type, 0)
    growth = Growth(
        activity_type=activity_type,
        point_awareded=points_awarded,
        date=activity_date,
        current_point=previous_total + points_awarded,
    )
    db.add(growth)
    return growth


@router.get("/growth", response_model=list[GrowthResponse])
def get_growths(db: Session = DB_DEPENDENCY, p: str = Query(default="")):
    query = db.query(Growth)
    if p:
        query = query.filter(sa.cast(Growth.date, sa.String).ilike(f"%{p}%"))
    return query.all()


@router.post("/growth", response_model=GrowthResponse)
def create_growth(growth: GrowthCreate, db: Session = DB_DEPENDENCY):
    new_growth = add_growth(db, growth.activity_type, growth.date)
    db.commit()
    db.refresh(new_growth)
    return new_growth
