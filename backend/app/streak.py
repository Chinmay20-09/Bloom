import datetime

from app.database import Habit, Habitcomplete, get_db
from app.schemas import (
    HabitCompletionCreate,
    HabitCompletionResponse,
    HabitCreate,
    HabitResponse,
    HabitUpdate,
)
from database import Habit, Habitcomplete, SessionLocal
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

DB_DEPENDENCY = Depends(get_db)


def get_frequency_days(habit_id: int, db: Session = DB_DEPENDENCY):
    db.query(Habit).filter(Habit.habit_id == habit_id).c(Habit.frequnecy_days)
