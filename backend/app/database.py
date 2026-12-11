import sqlalchemy as sa
from sqlalchemy.orm import DeclarativeBase, sessionmaker

engine = sa.create_engine("sqlite:///../backend/Bloom.db", echo=True)


class Base(DeclarativeBase):
    pass


class Journal(Base):
    __tablename__ = "journals"
    journal_id = sa.Column(sa.Integer, primary_key=True)
    title = sa.Column(sa.String, nullable=False)
    content = sa.Column(sa.Text, nullable=False)
    mood = sa.Column(sa.Integer, nullable=False)
    img = sa.Column(sa.String, nullable=True)
    created_at = sa.Column(sa.DateTime, default=sa.func.now())


class Mood(Base):
    __tablename__ = "moods"
    mood_id = sa.Column(sa.Integer, primary_key=True)
    mood = sa.Column(sa.Integer, nullable=False)
    created_at = sa.Column(sa.DateTime, default=sa.func.now())


if __name__ == "__database__":
    Base.metadata.create_all(bind=engine)

SessionLocal = sessionmaker(engine)

with SessionLocal() as session:
    session.commit()


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
