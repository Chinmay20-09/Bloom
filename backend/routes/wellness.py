from datetime import date
from typing import Literal

import sqlalchemy as sa
from app.database import Wellness, get_db
from app.schemas import (
    WellnessCreate,
    WellnessResponse,
)
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

router = APIRouter()
DB_DEPENDENCY = Depends(get_db)

@router.get("/wellness", response_model=list[WellnessResponse])
def get_well(db: Session = DB_DEPENDENCY, p: str = Query(default="")):
    if p:
      well = db.query(Wellness).filter(Wellness.log_date.ilike(f"%{p}%")).all()
    else:
      well = db.query(Wellness).all()
    return well
@router.get("wellness/{wellness_type}",response_model=list[WellnessResponse])
def get_wellness_by_type(db: Session = DB_DEPENDENCY, wellness_type: str = Query(default="")):
    if wellness_type:
         well = db.query(Wellness.value).filter(Wellness.wellness_type.ilike(f"%{wellness_type}%")).all()
    else:
         well = db.query(Wellness.wellness_type,Wellness.value).all()
    return [row[0] for row in well]
   
@router.post("/wellness/{wellness_type}", response_model=WellnessResponse)
def create_well(
    wellness_type: Literal["sleep", "water", "movement","excercise","phone_use"],
    wellness: WellnessCreate,
    db: Session = DB_DEPENDENCY,
):
    if wellness_type in ("sleep", "water","phone_use"):
        if isinstance(wellness.value, bool) or not isinstance(wellness.value, (int, float)):
            raise HTTPException(status_code=422, detail=f"{wellness_type} value must be a number")
    elif not isinstance(wellness.value, str):
        raise HTTPException(status_code=422, detail="movement value must be a string")

    new_wellness = Wellness(value=wellness.value,wellness_type=wellness.wellness_type,log_date=wellness.log_date)
    db.add(new_wellness)
    db.commit()
    db.refresh(new_wellness)
    return new_wellness
    

