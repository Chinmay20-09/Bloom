import datetime

from app.database import Growth, get_db
from app.schemas import GrowthResponse
from fastapi import APIRouter, Depends, Query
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

Growth_Point={"mood":5,"journal":10,"habit": 5,
    "water": 3,
    "sleep": 3,
    "activity": 5
    }

def check_duplicate(db:Session,date:datetime.date):
    existing_growth=db.query(Growth.activity_type).filter(Growth.date == date).first()
    return bool(existing_growth)

def add_growth(db:Session,activity_type:str,date:datetime.date):
	if check_duplicate(db,date):
		return {"message":"Growth activity already exists for this date."}
	point_awarded=Growth_Point.get(activity_type,0)
	current_point=db.query(Growth.current_point).filter(Growth.date==date).first()
	if current_point:
		new_point=current_point[0]+point_awarded
	else:
		new_point=point_awarded
	growth=Growth(activity_type=activity_type,point_awareded=point_awarded,date=date,current_point=new_point)
	db.add(growth)
	db.commit()
	db.refresh(growth)
	return growth
