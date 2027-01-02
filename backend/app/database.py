import datetime
import os

import sqlalchemy as sa
from sqlalchemy import Boolean, ForeignKey
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, sessionmaker


class Base(DeclarativeBase):
    pass


DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///../backend/Bloom.db")
engine = sa.create_engine(DATABASE_URL, echo=True)


class Journal(Base):
    __tablename__ = "journals"

    journal_id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(nullable=False)
    content: Mapped[str] = mapped_column(sa.Text, nullable=False)
    mood: Mapped[str] = mapped_column(nullable=False)
    img: Mapped[str | None] = mapped_column(nullable=True)
    created_at: Mapped[datetime.datetime] = mapped_column(server_default=sa.func.now())


class Mood(Base):
    __tablename__ = "moods"

    mood_id: Mapped[int] = mapped_column(primary_key=True)
    mood: Mapped[str] = mapped_column(nullable=False)
    secondary_mood: Mapped[str] = mapped_column(nullable=True)
    note: Mapped[str | None] = mapped_column(sa.Text, nullable=True)
    created_at: Mapped[datetime.datetime] = mapped_column(server_default=sa.func.now())
    mood_date: Mapped[datetime.date] = mapped_column(
        sa.Date,
        nullable=False,
    )


class Habit(Base):
    __tablename__ = "Habits"
    habit_id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(nullable=False)
    details: Mapped[str] = mapped_column(nullable=True)
    created_at: Mapped[datetime.datetime] = mapped_column(server_default=sa.func.now())
    frequency_days: Mapped[list[int]] = mapped_column(sa.JSON, nullable=False)


class Habitcomplete(Base):
    __tablename__ = "HabitStreak"

    habit_id: Mapped[int] = mapped_column(
        ForeignKey(Habit.habit_id),
        primary_key=True,
    )

    completed_date: Mapped[datetime.date] = mapped_column(
        sa.Date,
        primary_key=True,
    )


class Wellness(Base):
    __tablename__ = "Wellness"
    wellness_id: Mapped[int] = mapped_column(primary_key=True)
    wellness_type: Mapped[str] = mapped_column(nullable=False)
    value: Mapped[int] = mapped_column(nullable=False)
    log_date: Mapped[datetime.datetime] = mapped_column(sa.Date(), nullable=False)


class Growth(Base):
    __tablename__ = "Growth Activity"
    growth_id: Mapped[int] = mapped_column(primary_key=True)
    activity_type: Mapped[str] = mapped_column(nullable=False)
    point_awareded: Mapped[int] = mapped_column(nullable=False)
    date: Mapped[datetime.date] = mapped_column(sa.Date, nullable=False)
    current_point: Mapped[int] = mapped_column(nullable=False, default=0)


class Users(Base):
    __tablename__ = "users"
    user_id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(nullable=False)
    Alias: Mapped[str] = mapped_column(nullable=True)
    growth_point: Mapped[int] = mapped_column(
        ForeignKey(Growth.current_point), nullable=False
    )
    plant_stage: Mapped[str] = mapped_column(nullable=False)


class Profile(Base):
    __tablename__ = "profiles"

    profile_id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(nullable=False)
    display_name: Mapped[str | None] = mapped_column(nullable=True)
    alias: Mapped[str | None] = mapped_column(nullable=True)
    bio: Mapped[str | None] = mapped_column(sa.Text, nullable=True)
    avatar: Mapped[str | None] = mapped_column(nullable=True)
    created_at: Mapped[datetime.datetime] = mapped_column(server_default=sa.func.now())
    updated_at: Mapped[datetime.datetime] = mapped_column(
        server_default=sa.func.now(), onupdate=sa.func.now()
    )


class UserSettings(Base):
    __tablename__ = "user_settings"

    settings_id: Mapped[int] = mapped_column(primary_key=True)
    profile_id: Mapped[int | None] = mapped_column(
        ForeignKey(Profile.profile_id), nullable=True, unique=True
    )
    theme: Mapped[str] = mapped_column(nullable=False, default="light")
    language: Mapped[str] = mapped_column(nullable=False, default="en")
    reminders_enabled: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=True
    )
    reminder_time: Mapped[str] = mapped_column(nullable=False, default="09:00")
    water_reminder: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=True
    )
    mood_reminder: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=True
    )
    habit_reminder: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=True
    )
    journal_reminder: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=True
    )
    share_analytics: Mapped[bool] = mapped_column(
        Boolean, nullable=False, default=False
    )
    profile_visibility: Mapped[str] = mapped_column(
        nullable=False, default="private"
    )
    created_at: Mapped[datetime.datetime] = mapped_column(server_default=sa.func.now())


Base.metadata.create_all(bind=engine)

with engine.begin() as connection:
    mood_columns = {
        column["name"] for column in sa.inspect(connection).get_columns("moods")
    }
    if "note" not in mood_columns:
        connection.execute(sa.text("ALTER TABLE moods ADD COLUMN note TEXT"))

SessionLocal = sessionmaker(engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
