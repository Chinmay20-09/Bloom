

import fastapi
import uvicorn
from app.database import Journal, get_db
from app.schemas import JournalCreate
from fastapi import Depends
from sqlalchemy.orm import Session

app = fastapi.FastAPI()


@app.get("/health")
async def health_check():
    return {"status": "ok"}
@app.get("/journals")
def get_journals(db: Session = Depends(get_db)):  # noqa: B008
    journals = db.query(Journal).all()
    return journals

@app.post("/journals")
def create_journal(journal: JournalCreate, db: Session = Depends(get_db)):
    new_journal = Journal(
        title=journal.title, content=journal.content, mood=journal.mood
    )

    db.add(new_journal)
    db.commit()

    return {"message": "Journal created"}
uvicorn.run(app, host="localhost", port=8000)