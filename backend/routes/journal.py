from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database import Journal, get_db
from app.schemas import JournalCreate, JournalResponse, JournalUpdate
from routes.growth import add_growth

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)


@router.get("/journals", response_model=list[JournalResponse])
def get_journals(db: Session = DB_DEPENDENCY, p: str = Query(default="")):
    if p:
        journals = db.query(Journal).filter(Journal.title.ilike(f"%{p}%")).all()
    else:
        journals = db.query(Journal).all()
    return journals


@router.post("/journals", response_model=JournalResponse)
def create_journal(journal: JournalCreate, db: Session = DB_DEPENDENCY):
    new_journal = Journal(
        title=journal.title,
        content=journal.content,
        mood=journal.mood,
        img=journal.img,
    )
    db.add(new_journal)
    add_growth(db, "journal", date.today())
    db.commit()
    db.refresh(new_journal)

    return new_journal


@router.put("/journal/{journal_id}")
def change_journal(
    journal_id: int, journal: JournalCreate, db: Session = DB_DEPENDENCY
):
    modified_journal = (
        db.query(Journal).filter(Journal.journal_id == journal_id).first()
    )
    if not modified_journal:
        raise HTTPException(status_code=404, detail="Journal not found")

    modified_journal.title = journal.title
    modified_journal.content = journal.content
    modified_journal.mood = journal.mood
    modified_journal.img = journal.img

    db.commit()
    return {"message": "Modified Successfully"}


@router.patch("/journal/{journal_id}")
def modify_journal(
    journal_id: int, journal: JournalUpdate, db: Session = DB_DEPENDENCY
):
    modified_entry = db.query(Journal).filter(Journal.journal_id == journal_id).first()
    if not modified_entry:
        raise HTTPException(status_code=404, detail="Entry not found")
    updates = journal.model_dump(exclude_unset=True)
    for field, value in updates.items():
        setattr(modified_entry, field, value)
    db.commit()
    return {"message": "Modified Successfully"}


@router.delete("/journal/{journal_id}")
def drop_entry(journal_id: int, db: Session = DB_DEPENDENCY):
    selected_entry = db.query(Journal).filter(Journal.journal_id == journal_id).first()
    if not selected_entry:
        raise HTTPException(status_code=404, detail="Entry not found")
    db.delete(selected_entry)
    db.commit()
    return {"message": "Deleted Successfully"}
