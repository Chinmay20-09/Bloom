from datetime import date, timedelta

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import Habit, Habitcomplete, Mood, Wellness, get_db
from app.schemas import (
    HabitCompletionRate,
    HabitInsights,
    InsightsSummary,
    MoodInsights,
    MoodTrendPoint,
    WellnessInsights,
    WellnessTypeSummary,
)

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)

WELLNESS_TYPES = ("water", "sleep", "movement", "excercise", "phone_use")

MOOD_SCORES = {
    # Legacy mood labels
    "happy": 5,
    "excited": 5,
    "mostly good": 4,
    "calm": 4,
    "somewhere in between": 3,
    "a little difficult": 2,
    "anxious": 2,
    "stressed": 2,
    "sad": 1,
    "very difficult": 1,
    # Primary emotions
    "joy": 5,
    "trust": 4,
    "anticipation": 4,
    "surprise": 3,
    "fear": 2,
    "sadness": 2,
    "anger": 1,
    "disgust": 1,
}


def mood_score(mood: str | None, secondary_mood: str | None = None) -> int | None:
    for label in (mood, secondary_mood):
        if not label:
            continue
        score = MOOD_SCORES.get(label.strip().lower())
        if score is not None:
            return score
    return None


def validate_date_range(
    start_date: date | None, end_date: date | None
) -> tuple[date | None, date | None]:
    if start_date and end_date and start_date > end_date:
        raise HTTPException(
            status_code=400, detail="start_date must be before or equal to end_date"
        )
    return start_date, end_date


def build_mood_insights(
    db: Session, start_date: date | None, end_date: date | None
) -> MoodInsights:
    query = db.query(Mood)
    if start_date:
        query = query.filter(Mood.mood_date >= start_date)
    if end_date:
        query = query.filter(Mood.mood_date <= end_date)
    moods = query.order_by(Mood.mood_date.asc(), Mood.mood_id.asc()).all()

    distribution: dict[str, int] = {}
    daily_scores: dict[date, list[int]] = {}
    all_scores: list[int] = []

    for entry in moods:
        distribution[entry.mood] = distribution.get(entry.mood, 0) + 1
        score = mood_score(entry.mood, entry.secondary_mood)
        if score is None:
            continue
        all_scores.append(score)
        daily_scores.setdefault(entry.mood_date, []).append(score)

    trend = [
        MoodTrendPoint(
            date=day,
            average_score=round(sum(scores) / len(scores), 2),
            count=len(scores),
        )
        for day, scores in sorted(daily_scores.items())
    ]

    return MoodInsights(
        start_date=start_date,
        end_date=end_date,
        total_entries=len(moods),
        average_score=(
            round(sum(all_scores) / len(all_scores), 2) if all_scores else None
        ),
        trend=trend,
        distribution=distribution,
    )


def build_habit_insights(
    db: Session, start_date: date | None, end_date: date | None
) -> HabitInsights:
    today = date.today()
    range_end = end_date or today
    habits = db.query(Habit).order_by(Habit.habit_id.asc()).all()

    rates: list[HabitCompletionRate] = []
    total_scheduled = 0
    total_completed = 0

    for habit in habits:
        habit_start = start_date or habit.created_at.date()
        scheduled_dates: set[date] = set()
        current_date = habit_start

        while current_date <= range_end:
            if current_date.weekday() in habit.frequency_days:
                scheduled_dates.add(current_date)
            current_date += timedelta(days=1)

        completions_query = db.query(Habitcomplete.completed_date).filter(
            Habitcomplete.habit_id == habit.habit_id
        )
        if start_date:
            completions_query = completions_query.filter(
                Habitcomplete.completed_date >= start_date
            )
        if end_date:
            completions_query = completions_query.filter(
                Habitcomplete.completed_date <= end_date
            )
        completed_dates = {
            row[0] for row in completions_query.all()
        } & scheduled_dates

        scheduled_count = len(scheduled_dates)
        completed_count = len(completed_dates)
        total_scheduled += scheduled_count
        total_completed += completed_count

        rates.append(
            HabitCompletionRate(
                habit_id=habit.habit_id,
                title=habit.title,
                scheduled_days=scheduled_count,
                completed_days=completed_count,
                completion_rate=(
                    round((completed_count / scheduled_count) * 100, 2)
                    if scheduled_count
                    else 0.0
                ),
            )
        )

    return HabitInsights(
        start_date=start_date,
        end_date=end_date,
        total_scheduled=total_scheduled,
        total_completed=total_completed,
        completion_rate=(
            round((total_completed / total_scheduled) * 100, 2)
            if total_scheduled
            else 0.0
        ),
        habits=rates,
    )


def build_wellness_insights(
    db: Session, start_date: date | None, end_date: date | None
) -> WellnessInsights:
    query = db.query(Wellness)
    if start_date:
        query = query.filter(Wellness.log_date >= start_date)
    if end_date:
        query = query.filter(Wellness.log_date <= end_date)
    records = query.order_by(Wellness.wellness_id.asc()).all()

    summaries: list[WellnessTypeSummary] = []
    for wellness_type in WELLNESS_TYPES:
        values = [
            record.value
            for record in records
            if record.wellness_type == wellness_type
        ]
        numeric_values = [
            value
            for value in values
            if isinstance(value, (int, float)) and not isinstance(value, bool)
        ]
        summaries.append(
            WellnessTypeSummary(
                wellness_type=wellness_type,
                count=len(values),
                total=sum(numeric_values),
                average=(
                    round(sum(numeric_values) / len(numeric_values), 2)
                    if numeric_values
                    else None
                ),
                latest=values[-1] if values else None,
            )
        )

    return WellnessInsights(
        start_date=start_date,
        end_date=end_date,
        total_logs=len(records),
        by_type=summaries,
    )


@router.get("/insights", response_model=InsightsSummary)
def get_insights_summary(
    start_date: date | None = Query(default=None),
    end_date: date | None = Query(default=None),
    db: Session = DB_DEPENDENCY,
):
    start_date, end_date = validate_date_range(start_date, end_date)
    return InsightsSummary(
        start_date=start_date,
        end_date=end_date,
        moods=build_mood_insights(db, start_date, end_date),
        habits=build_habit_insights(db, start_date, end_date),
        wellness=build_wellness_insights(db, start_date, end_date),
    )


@router.get("/insights/moods", response_model=MoodInsights)
def get_mood_insights(
    start_date: date | None = Query(default=None),
    end_date: date | None = Query(default=None),
    db: Session = DB_DEPENDENCY,
):
    start_date, end_date = validate_date_range(start_date, end_date)
    return build_mood_insights(db, start_date, end_date)


@router.get("/insights/habits", response_model=HabitInsights)
def get_habit_insights(
    start_date: date | None = Query(default=None),
    end_date: date | None = Query(default=None),
    db: Session = DB_DEPENDENCY,
):
    start_date, end_date = validate_date_range(start_date, end_date)
    return build_habit_insights(db, start_date, end_date)


@router.get("/insights/wellness", response_model=WellnessInsights)
def get_wellness_insights(
    start_date: date | None = Query(default=None),
    end_date: date | None = Query(default=None),
    db: Session = DB_DEPENDENCY,
):
    start_date, end_date = validate_date_range(start_date, end_date)
    return build_wellness_insights(db, start_date, end_date)
