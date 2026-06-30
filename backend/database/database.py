# Database configuration and session management for SQLAlchemy
# Sets up engine, session factory, and dependency for FastAPI routes
from os import getenv
from dotenv import load_dotenv

from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base


load_dotenv()

DATABASE_URL = getenv("DATABASE_URL")

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()

# Dependency that provides a database session per request
# Ensures proper opening and closing of DB connections
def get_db():
    db = SessionLocal()

    try:
        yield db
    finally:
        db.close()