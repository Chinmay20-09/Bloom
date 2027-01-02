# backend

## Setup

```powershell
mkdir backend
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
```

Run the API from the `backend` folder:

```powershell
.\.venv\Scripts\python.exe main.py
```

Run the tests from the `backend` folder:

```powershell
.\.venv\Scripts\python.exe -m pytest
```

## API endpoints

### Health

- `GET /health` — service status.

### Journals

- `GET /journals?p=` — list journals. `p` filters by title.
- `POST /journals` — create a journal.
- `PUT /journal/{journal_id}` — replace a journal.
- `PATCH /journal/{journal_id}` — update some journal fields.
- `DELETE /journal/{journal_id}` — delete a journal.

### Moods

- `POST /moods` — record a mood.
- `GET /moods?view=all|daily&date_filter=` — list mood history. `daily` returns the latest entry per day.

### Habits

- `GET /habits?p=` — list habits. `p` filters by title.
- `POST /habits` — create a habit.
- `GET /habit/{habit_id}` — get one habit.
- `PUT /habit/{habit_id}` — replace a habit.
- `PATCH /habit/{habit_id}` — update some habit fields.
- `DELETE /habit/{habit_id}` — delete a habit.
- `POST /habit/{habit_id}/streak` — mark a habit complete for a date. A duplicate date returns 409.
- `GET /habit/{habit_id}/history` — list habit completions.
- `GET /habit/{habit_id}/streak` — get current and longest streaks.

### Wellness

- `GET /wellness?p=` — list wellness records. `p` filters by date.
- `GET /wellness/{wellness_type}` — list values for one type.
- `POST /wellness/{wellness_type}` — add a wellness record. Types: `water`, `sleep`, `movement`, `excercise`, `phone_use`.

### Growth

- `GET /growth?p=` — list growth records. `p` filters by date.
- `POST /growth` — add a growth activity. One activity per type per day gets points.
- `GET /user/stages?p=` — get the plant stage for a points value.

### Insights

All insight endpoints accept optional `start_date` and `end_date` query parameters. If `start_date` is after `end_date`, the API returns 400.

- `GET /insights` — combined mood, habit and wellness statistics.
- `GET /insights/moods` — total entries, average mood score, daily trend and mood distribution.
- `GET /insights/habits` — scheduled days, completed days and completion rate for each habit.
- `GET /insights/wellness` — count, total, average and latest value for each wellness type.

### Home

- `GET /home?day=` — daily summary. `day` defaults to today. Returns the day's latest mood, today's habit progress, today's wellness records and the current plant status.

### Profiles

- `GET /profiles` — list profiles.
- `GET /profile/{profile_id}` — get one profile.
- `POST /profiles` — create a profile.
- `PUT /profile/{profile_id}` — replace a profile.
- `PATCH /profile/{profile_id}` — update some profile fields.

### Settings

- `GET /settings?profile_id=` — get settings. `profile_id` selects one profile's settings.
- `GET /settings/{settings_id}` — get settings by ID.
- `POST /settings` — create settings. `profile_id` is optional. A profile can have only one settings record; a duplicate returns 409.
- `PUT /settings/{settings_id}` — replace preferences.
- `PATCH /settings/{settings_id}` — update some preferences.
- `PATCH /settings/{settings_id}/reminders` — update reminder configuration.
- `PATCH /settings/{settings_id}/privacy` — update privacy preferences.
