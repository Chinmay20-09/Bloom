from datetime import datetime, date

from pydantic import BaseModel, ConfigDict


class JournalCreate(BaseModel):
    title: str
    content: str
    mood: int
    img: str


class JournalResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    journal_id: int
    title: str
    content: str
    mood: int
    img: str
    created_at: datetime


class JournalUpdate(BaseModel):
    title: str | None = None
    content: str | None = None
    mood: int | None = None
    img: str | None = None


class MoodCreate(BaseModel):
    mood: int
    mood_date: date


class MoodResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    mood_id: int
    mood: int
    created_at: datetime
    mood_date: date
