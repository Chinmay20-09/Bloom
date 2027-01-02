from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.database import Habit, Habitcomplete, get_db
from app.schemas import (
    HabitCompletionCreate,
    HabitCreate,
    HabitResponse,
    HabitUpdate,
)
from app.streak import (
    calculate_streak,
    get_completed_dates,
    get_frequency_days,
)
from routes.growth import add_growth

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)


@router.get("/habits", response_model=list[HabitResponse])
def get_habits(db: Session = DB_DEPENDENCY, p: str = Query(default="")):
    if p:
        habits = db.query(Habit).filter(Habit.title.ilike(f"%{p}%")).all()
    else:
        habits = db.query(Habit).all()
    return habits


@router.get("/habit/{habit_id}", response_model=HabitResponse)
def get_habit(habit_id: int, db: Session = DB_DEPENDENCY):
    habit = db.query(Habit).filter(Habit.habit_id == habit_id).first()
    if not habit:
        raise HTTPException(status_code=404, detail="Habit not found")
    return habit


@router.post("/habits")
def create_habit(habit: HabitCreate, db: Session = DB_DEPENDENCY):
    new_habit = Habit(
        title=habit.title, details=habit.details, frequency_days=habit.frequency_days
    )
    db.add(new_habit)
    db.commit()

    return {"message": "habit created"}


@router.put("/habit/{habit_id}")
def change_habit(habit_id: int, habit: HabitCreate, db: Session = DB_DEPENDENCY):
    modified_habit = db.query(Habit).filter(Habit.habit_id == habit_id).first()
    if not modified_habit:
        raise HTTPException(status_code=404, detail="habit not found")
    modified_habit.title = habit.title
    modified_habit.details = habit.details
    modified_habit.frequency_days = habit.frequency_days

    db.commit()
    return {"message": "Modified Successfully"}


@router.patch("/habit/{habit_id}")
def modify_habit(habit_id: int, habit: HabitUpdate, db: Session = DB_DEPENDENCY):
    modified_entry = db.query(Habit).filter(Habit.habit_id == habit_id).first()
    if not modified_entry:
        raise HTTPException(status_code=404, detail="Entry not found")
    updates = habit.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(modified_entry, field, value)
    db.commit()
    return {"message": "Modified Successfully"}


@router.delete("/habit/{habit_id}")
def drop_entry(habit_id: int, db: Session = DB_DEPENDENCY):
    selected_entry = db.query(Habit).filter(Habit.habit_id == habit_id).first()
    if not selected_entry:
        raise HTTPException(status_code=404, detail="Entry not found")
    db.delete(selected_entry)
    db.commit()
    return {"message": "Deleted Successfully"}


@router.post("/habit/{habit_id}/streak")
def add_streak(
    habit_id: int,
    completion: HabitCompletionCreate,
    db: Session = DB_DEPENDENCY,
):
    selected_habit = db.query(Habit).filter(Habit.habit_id == habit_id).first()

    if not selected_habit:
        raise HTTPException(status_code=404, detail="Entry not found")
    streak = Habitcomplete(
        habit_id=habit_id,
        completed_date=completion.completed_date,
    )

    db.add(streak)

    try:
        add_growth(db, "habit", completion.completed_date)
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Habit already completed on this date",
        )

    return {"message": "Streak added Successfully"}


@router.get("/habit/{habit_id}/history")
def get_streak(habit_id: int, db: Session = DB_DEPENDENCY):
    selected_habit = db.query(Habit).filter(Habit.habit_id == habit_id).first()
    if not selected_habit:
        raise HTTPException(status_code=404, detail="Entry not found")
    return db.query(Habitcomplete).filter(Habitcomplete.habit_id == habit_id).all()


@router.get("/habit/{habit_id}/streak")
def current_streak(habit_id: int, db: Session = DB_DEPENDENCY):

    selected_habit = db.query(Habit).filter(Habit.habit_id == habit_id).first()

    if not selected_habit:
        raise HTTPException(status_code=404, detail="Habit not found")

    frequency_days = get_frequency_days(db, habit_id)
    completed_dates = get_completed_dates(db, habit_id)
    if frequency_days is None:
        raise HTTPException(status_code=404, detail="Habit not found")

    result = calculate_streak(
        frequency_days=frequency_days,
        completed_dates=completed_dates,
        start_date=selected_habit.created_at.date(),
    )

    return result
