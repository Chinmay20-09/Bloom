import datetime

import sqlalchemy as sa
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, sessionmaker
from sqlalchemy.pool import StaticPool


class Base(DeclarativeBase):
    pass


engine = sa.create_engine("sqlite:///../backend/Bloom.db", echo=True)
test_engine = sa.create_engine(
    "sqlite://",
    echo=True,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)


class Journal(Base):
    __tablename__ = "journals"

    journal_id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(nullable=False)
    content: Mapped[str] = mapped_column(sa.Text, nullable=False)
    mood: Mapped[int] = mapped_column(nullable=False)
    img: Mapped[str | None] = mapped_column(nullable=True)
    created_at: Mapped[datetime.datetime] = mapped_column(server_default=sa.func.now())


class Mood(Base):
    __tablename__ = "moods"

    mood_id: Mapped[int] = mapped_column(primary_key=True)
    mood: Mapped[int] = mapped_column(nullable=False)
    created_at: Mapped[datetime.datetime] = mapped_column(server_default=sa.func.now())


if __name__ == "__main__":
    Base.metadata.create_all(bind=engine)

SessionLocal = sessionmaker(engine)
TestingSessionLocal = sessionmaker(test_engine)


def override_db():
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
