from sqlalchemy import create_engine, inspect, text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from app.config import settings


def _normalize_db_url(url: str) -> str:
    """Normalize Heroku/Neon-style postgres:// URLs to SQLAlchemy's postgresql:// scheme."""
    if url.startswith("postgres://"):
        return "postgresql://" + url[len("postgres://"):]
    return url


DATABASE_URL = _normalize_db_url(settings.DATABASE_URL)

# SQLite connection args for multithreaded FastAPI access
connect_args = {"check_same_thread": False} if "sqlite" in DATABASE_URL else {}

engine = create_engine(
    DATABASE_URL,
    connect_args=connect_args,
    pool_pre_ping=True,
    echo=False
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()


def ensure_schema_columns() -> None:
    """Idempotently adds device_id columns to pre-existing SQLite/Postgres tables."""
    inspector = inspect(engine)
    for table in ("job_descriptions", "candidate_resumes", "analysis_results"):
        if inspector.has_table(table):
            cols = {c["name"] for c in inspector.get_columns(table)}
            if "device_id" not in cols:
                with engine.begin() as conn:
                    conn.execute(text(f"ALTER TABLE {table} ADD COLUMN device_id VARCHAR(64)"))


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
