import fastapi
import uvicorn
from routes import (
    growth,
    habit,
    home,
    insights,
    journal,
    mood,
    profile,
    settings,
    user,
    wellness,
)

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


app.include_router(journal.router)
app.include_router(mood.router)
app.include_router(habit.router)
app.include_router(wellness.router)
app.include_router(growth.router)
app.include_router(user.router)
app.include_router(insights.router)
app.include_router(home.router)
app.include_router(profile.router)
app.include_router(settings.router)
if __name__ == "__main__":
    uvicorn.run(app, host="localhost", port=8000)
