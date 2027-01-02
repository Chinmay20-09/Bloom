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
    value: int | str
    log_date: date


class WellnessResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    wellness_id: int
    wellness_type: Literal["water", "sleep", "movement", "excercise", "phone_use"]
    value: int | str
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


class MoodTrendPoint(BaseModel):
    date: date
    average_score: float
    count: int


class MoodInsights(BaseModel):
    start_date: date | None
    end_date: date | None
    total_entries: int
    average_score: float | None
    trend: list[MoodTrendPoint]
    distribution: dict[str, int]


class HabitCompletionRate(BaseModel):
    habit_id: int
    title: str
    scheduled_days: int
    completed_days: int
    completion_rate: float


class HabitInsights(BaseModel):
    start_date: date | None
    end_date: date | None
    total_scheduled: int
    total_completed: int
    completion_rate: float
    habits: list[HabitCompletionRate]


class WellnessTypeSummary(BaseModel):
    wellness_type: str
    count: int
    total: int | float
    average: float | None
    latest: int | str | None


class WellnessInsights(BaseModel):
    start_date: date | None
    end_date: date | None
    total_logs: int
    by_type: list[WellnessTypeSummary]


class InsightsSummary(BaseModel):
    start_date: date | None
    end_date: date | None
    moods: MoodInsights
    habits: HabitInsights
    wellness: WellnessInsights


class PlantStageInfo(BaseModel):
    stage: int
    name: str
    message: str


class PlantStatus(BaseModel):
    total_points: int
    stage: PlantStageInfo
    progress_percentage: float
    points_to_next_stage: int


class TodayHabitProgress(BaseModel):
    total: int
    completed: int
    habits: list[dict]


class HomeSummary(BaseModel):
    date: date
    mood: MoodResponse | None
    habits: TodayHabitProgress
    wellness: list[WellnessResponse]
    plant: PlantStatus


class ProfileCreate(BaseModel):
    username: str = Field(min_length=1, max_length=50)
    display_name: str | None = Field(default=None, max_length=100)
    alias: str | None = Field(default=None, max_length=50)
    bio: str | None = Field(default=None, max_length=500)
    avatar: str | None = None


class ProfileUpdate(BaseModel):
    username: str | None = Field(default=None, min_length=1, max_length=50)
    display_name: str | None = Field(default=None, max_length=100)
    alias: str | None = Field(default=None, max_length=50)
    bio: str | None = Field(default=None, max_length=500)
    avatar: str | None = None


class ProfileResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    profile_id: int
    username: str
    display_name: str | None
    alias: str | None
    bio: str | None
    avatar: str | None
    created_at: datetime
    updated_at: datetime


class ReminderSettings(BaseModel):
    reminders_enabled: bool | None = None
    reminder_time: str | None = Field(
        default=None, pattern=r"^([01]\d|2[0-3]):[0-5]\d$"
    )
    water_reminder: bool | None = None
    mood_reminder: bool | None = None
    habit_reminder: bool | None = None
    journal_reminder: bool | None = None


class PrivacySettings(BaseModel):
    share_analytics: bool | None = None
    profile_visibility: Literal["private", "friends", "public"] | None = None


class SettingsCreate(BaseModel):
    profile_id: int | None = None
    theme: Literal["light", "dark"] = "light"
    language: str = Field(default="en", min_length=2, max_length=10)
    reminders_enabled: bool = True
    reminder_time: str = Field(
        default="09:00", pattern=r"^([01]\d|2[0-3]):[0-5]\d$"
    )
    water_reminder: bool = True
    mood_reminder: bool = True
    habit_reminder: bool = True
    journal_reminder: bool = True
    share_analytics: bool = False
    profile_visibility: Literal["private", "friends", "public"] = "private"


class SettingsUpdate(BaseModel):
    theme: Literal["light", "dark"] | None = None
    language: str | None = Field(default=None, min_length=2, max_length=10)
    reminders_enabled: bool | None = None
    reminder_time: str | None = Field(
        default=None, pattern=r"^([01]\d|2[0-3]):[0-5]\d$"
    )
    water_reminder: bool | None = None
    mood_reminder: bool | None = None
    habit_reminder: bool | None = None
    journal_reminder: bool | None = None
    share_analytics: bool | None = None
    profile_visibility: Literal["private", "friends", "public"] | None = None


class SettingsResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    settings_id: int
    profile_id: int | None
    theme: str
    language: str
    reminders_enabled: bool
    reminder_time: str
    water_reminder: bool
    mood_reminder: bool
    habit_reminder: bool
    journal_reminder: bool
    share_analytics: bool
    profile_visibility: str
    created_at: datetime
