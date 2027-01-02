from fastapi import APIRouter, Query

from app.plant import PLANT_STAGES, get_plant_stage

router = APIRouter()


@router.get("/user/stages")
def get_stages(p: int = Query(default=0)):
    stage = get_plant_stage(p)
    return [
        {
            "stage": item["stage"],
            "name": item["name"],
            "message": item["message"],
        }
        for item in PLANT_STAGES
        if item["stage"] == stage["stage"]
    ]
