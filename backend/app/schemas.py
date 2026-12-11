from pydantic import BaseModel


class JournalCreate(BaseModel):
    journal_id: int
    title: str
    content: str
    mood: int
    img: str
    created_at: str


class MoodCreate(BaseModel):
    mood: int
    created_at: str
