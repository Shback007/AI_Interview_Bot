from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.interview_session import InterviewSession


def get_session(
    session_id: int,
    db: Session
) -> InterviewSession:

    session = (
        db.query(InterviewSession)
        .filter(
            InterviewSession.id == session_id
        )
        .first()
    )

    if session is None:

        raise HTTPException(
            status_code=404,
            detail="Interview session not found."
        )

    return session