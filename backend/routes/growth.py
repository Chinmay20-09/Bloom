from app.database import Growth, get_db
from app.schemas import GrowthResponse
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)


@router.get("/growth", response_model=list[GrowthResponse])
def get_growths(db: Session = DB_DEPENDENCY, p: str = Query(default="")):
    if p:
        growths = db.query(Growth).filter(Growth.date.ilike(f"%{p}%")).all()
    else:
        growths = db.query(Growth).all()
    return growths
