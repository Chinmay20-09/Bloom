from pydantic import BaseModel


class JournalCreate(BaseModel):
    title: str
    content: str
    created_at: str

class MoodCreate(BaseModel):
    mood: int
    created_at: str
