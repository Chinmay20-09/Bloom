from pathlib import Path
from typing import ClassVar

import pytest


class TestData:
    __test__ = False

    HABIT_CREATE: ClassVar[dict[str, object]] = {
        "title": "Reading",
        "details": "Read 20 pages every day",
        "frequency_days": [0, 1, 2, 3, 4, 5, 6],
    }
    HABIT_UPDATE: ClassVar[dict[str, object]] = {
        "title": "Exercise",
        "details": "Exercise for 30 minutes",
        "frequency_days": [0, 1, 2, 4],
    }
    HABIT_COMPLETION: ClassVar[dict[str, object]] = {"completed_date": "2026-12-15"}

    JOURNAL_CREATE: ClassVar[dict[str, object]] = {
        "title": "My day",
        "content": "Today was productive.",
        "mood": "Mostly good",
        "img": "image.jpg",
    }
    JOURNAL_UPDATE: ClassVar[dict[str, object]] = {
        "title": "My day",
        "content": "Today was happy",
        "mood": "A little difficult",
        "img": "image.jpg",
    }

    MOOD_FIRST: ClassVar[dict[str, object]] = {
        "mood": "happy",
        "secondary_mood": "amused",
        "mood_date": "2026-12-15",
    }
    MOOD_SECOND: ClassVar[dict[str, object]] = {
        "mood": "sad",
        "secondary_mood": "jealous",
        "mood_date": "2026-12-15",
    }

    WELLNESS_WATER: ClassVar[dict[str, object]] = {
        "wellness_type": "water",
        "value": 8,
        "log_date": "2026-12-27",
    }
    GROWTH_JOURNAL: ClassVar[dict[str, object]] = {
        "activity_type": "journal",
        "point_awareded": 10,
        "date": "2026-12-27",
        "current_point": 10,
    }
    GROWTH_CREATE: ClassVar[dict[str, object]] = {
        "activity_type": "journal",
        "date": "2026-12-27",
    }
    GROWTH_MOOD: ClassVar[dict[str, object]] = {
        "activity_type": "mood",
        "date": "2026-12-27",
    }


if __name__ == "__main__":
    tests_dir = Path(__file__).resolve().parent
    raise SystemExit(pytest.main(["-vv", "--tb=short", str(tests_dir)]))
