from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.user import User

from app.models.enums import InterviewStatus
from app.models.interview_session import InterviewSession

from app.services.interview.utils import get_session


class InterviewReportService:

    def get_interview_report(
        self,
        session_id: int,
        current_user: User,
        db: Session
    ):

        session = get_session(
            session_id,
            db
        )

        if session.user_id != current_user.id:

            raise HTTPException(
                status_code=403,
                detail="You are not authorized to access this interview report."
            )

        if session.report is None:

            raise HTTPException(
                status_code=404,
                detail="Interview report not found."
            )

        report = session.report

        return {
            "session_id": session.id,
            "role": session.role,
            "experience": session.experience,
            "difficulty": session.difficulty,
            "completed_at": session.completed_at,

            "overall_score": report.overall_score,
            "technical_score": report.technical_score,
            "communication_score": report.communication_score,
            "problem_solving_score": report.problem_solving_score,

            "recommendation": report.recommendation,

            "strengths": report.strengths,
            "weaknesses": report.weaknesses,

            "feedback": report.feedback
        }

    def get_interview_history(
        self,
        current_user: User,
        db: Session
    ):

        sessions = (
            db.query(InterviewSession)
            .filter(
                InterviewSession.user_id == current_user.id,
                InterviewSession.status == InterviewStatus.COMPLETED.value
            )
            .order_by(
                InterviewSession.completed_at.desc()
            )
            .all()
        )

        history = []

        for session in sessions:

            history.append(
                {
                    "session_id": session.id,
                    "role": session.role,
                    "experience": session.experience,
                    "difficulty": session.difficulty,
                    "completed_at": session.completed_at,
                    "overall_score": session.report.overall_score,
                    "recommendation": session.report.recommendation
                }
            )

        return history