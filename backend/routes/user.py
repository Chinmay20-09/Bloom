
from fastapi import APIRouter, Query


stage_1={"stage": 1,
        "name": "Seed",
        "message": "Every beautiful thing begins somewhere."}
stage_2={"stage": 2,
        "name": "First Sprout",
        "message": "A little beginning is still a beginning."}
stage_3={"stage":3,
         "name": "Little Plant",
         "message": "Look how far you've come."}
stage_4={"stage": 4,
         "name": "Growing Plant",
            "message": "Your small steps are becoming something beautiful."}
stage_5={"stage": 5,
         "name": "Bloom",
         "message": "You are growing at your own pace."}
router = APIRouter()

@router.get("/user/stages")
def get_stages(p: int = Query(default=0)):
    if p > 179:
        return [stage_5]
    elif p < 179 and p > 99:
        return [stage_4]
    elif p < 99 and p > 49:
        return [stage_3]
    elif p < 49 and p > 19:
        return [stage_2]
    else:
        return [stage_1]
