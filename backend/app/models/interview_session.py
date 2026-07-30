from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import DateTime
from sqlalchemy import ForeignKey

from datetime import datetime, timezone

from sqlalchemy.orm import relationship

from app.database.database import Base
from app.models.enums import InterviewStatus


class InterviewSession(Base):
    
    """
    Stores New Interview session when a new interview starts.
    """

    __tablename__ = "interview_sessions"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    user_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    role = Column(
        String,
        nullable=False
    )

    experience = Column(
        String,
        nullable=False
    )

    difficulty = Column(
        String,
        nullable=False
    )

    status = Column(
        String,
        nullable=False,
        default=InterviewStatus.IN_PROGRESS.value
    )

    current_question = Column(
        Integer,
        nullable=False,
        default=1
    )

    max_questions = Column(
        Integer,
        nullable=False,
        default=8
    )

    started_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc)
    )

    completed_at = Column(
        DateTime,
        nullable=True
    )

    # -----------------------------
    # Relationships
    # -----------------------------

    user = relationship(
        "User",
        back_populates="interviews"
    )

    messages = relationship(
        "InterviewMessage",
        back_populates="session",
        cascade="all, delete-orphan"
    )

    report = relationship(
        "InterviewReport",
        back_populates="session",
        uselist=False,
        cascade="all, delete-orphan"
    )