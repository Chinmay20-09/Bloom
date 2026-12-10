

import fastapi
import uvicorn
from app.database import Journal, get_db
from app.schemas import JournalCreate
from fastapi import Depends
from routes import mood
from sqlalchemy.orm import Session

app = fastapi.FastAPI()


from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {"status": "ok"}
@app.get("/journals")
def get_journals(db: Session = Depends(get_db)):  # noqa: B008
    journals = db.query(Journal).all()
    return journals

@app.post("/journals")
def create_journal(journal: JournalCreate, db: Session = Depends(get_db)):  # noqa: B008
    new_journal = Journal(
        title=journal.title, content=journal.content, created_at=journal.created_at
    )

    db.add(new_journal)
    db.commit()

    return {"message": "Journal created"}
app.include_router(mood.router)
uvicorn.run(app, host="localhost", port=8000)