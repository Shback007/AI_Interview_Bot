from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from app.core import config

DATABASE_URL = (
    f"postgresql://{config.POSTGRES_USER}:"
    f"{config.POSTGRES_PASSWORD}@"
    f"{config.POSTGRES_HOST}:"
    f"{config.POSTGRES_PORT}/"
    f"{config.POSTGRES_DB}"
)

engine = create_engine(DATABASE_URL, echo=False)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)

Base = declarative_base()