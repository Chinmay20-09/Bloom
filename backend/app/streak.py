import datetime

from app.database import Habit, Habitcomplete
from sqlalchemy import select
from sqlalchemy.orm import Session


def get_frequency_days(db: Session, habit_id: int) -> list[int] | None:
    statement = select(Habit.frequency_days).where(Habit.habit_id == habit_id)
    return db.execute(statement).scalar_one_or_none()


def get_completed_dates(db: Session, habit_id: int) -> list[datetime.date]:
    statement = select(Habitcomplete.completed_date).where(
        Habitcomplete.habit_id == habit_id
    )
    return list(db.execute(statement).scalars().all())


def calculate_streak(
    frequency_days: list[int],
    completed_dates: list[datetime.date],
    start_date: datetime.date,
    today: datetime.date | None = None,
) -> dict:

    if today is None:
        today = datetime.date.today()

    scheduled_days = set(frequency_days)
    completed_set = set(completed_dates)

    # Generate all expected completion dates.
    expected_dates = []
    current_date = start_date

    while current_date <= today:
        if current_date.weekday() in scheduled_days:
            expected_dates.append(current_date)

        current_date += datetime.timedelta(days=1)

    # Calculate longest streak.
    longest_streak = 0
    running_streak = 0

    for expected_date in expected_dates:
        if expected_date in completed_set:
            running_streak += 1
            longest_streak = max(longest_streak, running_streak)
        else:
            running_streak = 0

    # Calculate current streak.
    # Today is still pending if it is scheduled but not completed.
    current_streak = 0

    dates_to_check = expected_dates.copy()

    if dates_to_check and dates_to_check[-1] == today and today not in completed_set:
        dates_to_check.pop()

    for expected_date in reversed(dates_to_check):
        if expected_date in completed_set:
            current_streak += 1
        else:
            break

    return {
        "current_streak": current_streak,
        "longest_streak": longest_streak,
    }
