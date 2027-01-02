from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


class JournalCreate(BaseModel):
    title: str
    content: str
    mood: str
    img: str | None = None


class JournalResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    journal_id: int
    title: str
    content: str
    mood: str
    img: str | None
    created_at: datetime


class JournalUpdate(BaseModel):
    title: str | None = None
    content: str | None = None
    mood: str | None = None
    img: str | None = None


class MoodCreate(BaseModel):
    mood: str
    secondary_mood: str
    note: str | None = None
    mood_date: date


class MoodResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    mood_id: int
    mood: str
    secondary_mood: str
    note: str | None
    created_at: datetime
    mood_date: date


class HabitCreate(BaseModel):
    title: str
    details: str
    frequency_days: list


class HabitResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    habit_id: int
    title: str
    details: str | None
    created_at: datetime
    frequency_days: list


class HabitUpdate(BaseModel):
    title: str | None = None
    details: str | None = None
    frequency_days: list[int] | None = None


class HabitCompletionCreate(BaseModel):
    completed_date: date


class HabitCompletionResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    habit_id: int
    completed_date: date


class WellnessCreate(BaseModel):
    wellness_type: Literal["water", "sleep", "movement", "excercise", "phone_use"]
    value: int
    log_date: date


class WellnessResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    wellness_id: int
    wellness_type: Literal["water", "sleep", "movement", "excercise", "phone_use"]
    value: int
    log_date: date


class GrowthCreate(BaseModel):
    activity_type: str
    date: date


class GrowthResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    growth_id: int
    activity_type: str
    point_awareded: int
    date: date
    current_point: int
