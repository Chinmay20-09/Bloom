from datetime import date

from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import Growth, Habit, Habitcomplete, Mood, Wellness, get_db
from app.plant import get_plant_stage, get_stage_progress
from app.schemas import (
    HomeSummary,
    PlantStageInfo,
    PlantStatus,
    TodayHabitProgress,
)

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)


def get_total_points(db: Session) -> int:
    latest = (
        db.query(Growth.current_point).order_by(Growth.growth_id.desc()).first()
    )
    return latest[0] if latest else 0


def build_plant_status(db: Session) -> PlantStatus:
    total_points = get_total_points(db)
    stage = get_plant_stage(total_points)
    progress = get_stage_progress(total_points)

    return PlantStatus(
        total_points=total_points,
        stage=PlantStageInfo(
            stage=stage["stage"],
            name=stage["name"],
            message=stage["message"],
        ),
        progress_percentage=progress["percentage"],
        points_to_next_stage=progress["remaining"],
    )


@router.get("/home", response_model=HomeSummary)
def get_home_summary(
    day: date | None = Query(default=None),
    db: Session = DB_DEPENDENCY,
):
    target_date = day or date.today()

    today_mood = (
        db.query(Mood)
        .filter(Mood.mood_date == target_date)
        .order_by(Mood.mood_id.desc())
        .first()
    )

    today_wellness = (
        db.query(Wellness)
        .filter(Wellness.log_date == target_date)
        .order_by(Wellness.wellness_id.asc())
        .all()
    )

    habits = db.query(Habit).order_by(Habit.habit_id.asc()).all()
    completed_ids = {
        row[0]
        for row in db.query(Habitcomplete.habit_id)
        .filter(Habitcomplete.completed_date == target_date)
        .all()
    }

    scheduled_habits = [
        habit
        for habit in habits
        if target_date.weekday() in habit.frequency_days
    ]
    habit_items = [
        {
            "habit_id": habit.habit_id,
            "title": habit.title,
            "completed": habit.habit_id in completed_ids,
        }
        for habit in scheduled_habits
    ]

    return HomeSummary(
        date=target_date,
        mood=today_mood,
        habits=TodayHabitProgress(
            total=len(scheduled_habits),
            completed=sum(1 for item in habit_items if item["completed"]),
            habits=habit_items,
        ),
        wellness=today_wellness,
        plant=build_plant_status(db),
    )
