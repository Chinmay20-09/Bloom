from app.database import Journal, get_db
from app.schemas import JournalCreate
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

router = APIRouter()


@router.get("/journals")
def get_journals(db: Session = Depends(get_db)):  # noqa: B008
    journals = db.query(Journal).all()
    return journals


@router.post("/journals")
def create_journal(journal: JournalCreate, db: Session = Depends(get_db)):  # noqa: B008
    new_journal = Journal(
        title=journal.title,
        content=journal.content,
        created_at=journal.created_at,
        mood=journal.mood,
        img=journal.img,
    )

    db.add(new_journal)
    db.commit()

    return {"message": "Journal created"}
