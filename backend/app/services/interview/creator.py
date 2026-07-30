from sqlalchemy.orm import Session
from sqlalchemy.exc import SQLAlchemyError
from fastapi import HTTPException

from app.models.enums import MessageSender
from app.models.interview_session import InterviewSession
from app.models.interview_message import InterviewMessage
from app.models.enums import InterviewStatus
from app.models.user import User

from app.services.gemini_service import gemini_service


class InterviewCreator:

    def _get_max_questions(
        self,
        difficulty: str
    ) -> int:

        difficulty = difficulty.lower()

        if difficulty == "easy":
            return 6

        elif difficulty == "medium":
            return 8

        elif difficulty == "hard":
            return 10

        return 8

    def start_interview(
        self,
        request,
        current_user: User,
        db: Session
    ):

        try:

            session = InterviewSession(
                user_id = current_user.id,
                role=request.role,
                experience=request.experience,
                difficulty=request.difficulty,
                status=InterviewStatus.IN_PROGRESS.value,
                current_question=1,
                max_questions=self._get_max_questions(
                    request.difficulty
                )
            )

            db.add(session)

            db.flush()

            first_question = gemini_service.generate_first_question(
                role=request.role,
                experience=request.experience,
                difficulty=request.difficulty
            )

            ai_message = InterviewMessage(
                session_id=session.id,
                sender=MessageSender.AI.value,
                message=first_question
            )

            db.add(ai_message)

            db.commit()

            return {
                "session_id": session.id,
                "role": session.role,
                "question": first_question,
                "question_number": session.current_question,
                "total_questions": session.max_questions
            }

        except SQLAlchemyError:

            db.rollback()

            raise HTTPException(
                status_code=500,
                detail="Unable to start interview session."
            )