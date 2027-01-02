PLANT_STAGES = [
    {
        "stage": 1,
        "name": "Seed",
        "message": "Every beautiful thing begins somewhere.",
        "min_points": 0,
        "max_points": 19,
    },
    {
        "stage": 2,
        "name": "First Sprout",
        "message": "A little beginning is still a beginning.",
        "min_points": 20,
        "max_points": 49,
    },
    {
        "stage": 3,
        "name": "Little Plant",
        "message": "Look how far you've come.",
        "min_points": 50,
        "max_points": 99,
    },
    {
        "stage": 4,
        "name": "Growing Plant",
        "message": "Your small steps are becoming something beautiful.",
        "min_points": 100,
        "max_points": 179,
    },
    {
        "stage": 5,
        "name": "Bloom",
        "message": "You are growing at your own pace.",
        "min_points": 180,
        "max_points": None,
    },
]


def get_plant_stage(points: int) -> dict:
    for stage in reversed(PLANT_STAGES):
        if points >= stage["min_points"]:
            return stage
    return PLANT_STAGES[0]


def get_stage_progress(points: int) -> dict:
    stage = get_plant_stage(points)
    start = stage["min_points"]
    end = stage["max_points"]

    if end is None:
        return {
            "percentage": 100.0,
            "current": points - start,
            "total": None,
            "remaining": 0,
        }

    span = end - start + 1
    current = min(span, points - start)
    return {
        "percentage": round((current / span) * 100, 2),
        "current": current,
        "total": span,
        "remaining": max(0, end + 1 - points),
    }
