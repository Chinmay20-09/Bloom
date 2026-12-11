from datetime import datetime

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


class MoodCreate(BaseModel):
    mood: int


class MoodResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    mood_id: int
    mood: int
    created_at: datetime
