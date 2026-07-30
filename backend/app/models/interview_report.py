from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, JSON

from datetime import datetime,timezone

from sqlalchemy.orm import relationship

from app.database.database import Base


class InterviewReport(Base):
    
    """
    Stores Report that is generated after an interview is over.
    """

    __tablename__ = "interview_reports"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    session_id = Column(
        Integer,
        ForeignKey("interview_sessions.id"),
        nullable=False,
        unique=True
    )

    overall_score = Column(
        Integer,
        nullable=False
    )

    technical_score = Column(
        Integer,
        nullable=False
    )

    communication_score = Column(
        Integer,
        nullable=False
    )

    problem_solving_score = Column(
        Integer,
        nullable=False
    )

    recommendation = Column(
        String,
        nullable=False
    )

    strengths = Column(
        JSON,
        nullable=False
    )

    weaknesses = Column(
        JSON,
        nullable=False
    )

    feedback = Column(
        String,
        nullable=False
    )

    created_at = Column(
        DateTime,
        default=lambda: datetime.now(timezone.utc)
    )

    session = relationship(
        "InterviewSession",
        back_populates="report"
    )