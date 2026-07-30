from datetime import datetime, timezone

from fastapi import HTTPException
from sqlalchemy.orm import Session

from app.models.user import User

from app.models.enums import MessageSender
from app.models.enums import InterviewStatus
from app.models.interview_message import InterviewMessage
from app.models.interview_report import InterviewReport
from app.models.interview_session import InterviewSession

from app.services.gemini_service import gemini_service
from app.services.interview.utils import get_session


class InterviewProcessor:

    def _get_conversation(
        self,
        session_id: int,
        db: Session
    ):

        messages = (
            db.query(InterviewMessage)
            .filter(
                InterviewMessage.session_id == session_id
            )
            .order_by(
                InterviewMessage.id
            )
            .all()
        )

        conversation = []

        for message in messages:

            conversation.append(
                {
                    "sender": message.sender,
                    "message": message.message
                }
            )

        return conversation

    def _complete_interview(
        self,
        session: InterviewSession,
        conversation: list,
        db: Session
    ):

        report = gemini_service.evaluate_interview(
            conversation=conversation,
            role=session.role,
            experience=session.experience,
            difficulty=session.difficulty
        )

        report_db = InterviewReport(
            session_id=session.id,
            overall_score=report["overall_score"],
            technical_score=report["technical_score"],
            communication_score=report["communication_score"],
            problem_solving_score=report["problem_solving_score"],
            recommendation=report["recommendation"],
            strengths=report["strengths"],
            weaknesses=report["weaknesses"],
            feedback=report["feedback"]
        )

        db.add(report_db)

        db.flush()

        session.status = InterviewStatus.COMPLETED.value
        session.completed_at = datetime.now(timezone.utc);

        db.commit()

        return {
            "completed": True,
            "session_id": session.id,
            "message": "Interview completed successfully."
        }

    def _continue_interview(
        self,
        session: InterviewSession,
        conversation: list,
        db: Session
    ):

        session.current_question += 1

        next_question = gemini_service.generate_next_question(
            conversation=conversation,
            role=session.role,
            experience=session.experience,
            difficulty=session.difficulty
        )

        ai_message = InterviewMessage(
            session_id=session.id,
            sender=MessageSender.AI.value,
            message=next_question
        )

        db.add(ai_message)

        db.commit()

        return {
            "completed": False,
            "session_id": session.id,
            "question": next_question,
            "question_number": session.current_question,
            "total_questions": session.max_questions,
}

    def submit_answer(
        self,
        request,
        current_user: User,
        db: Session
    ):

        session = get_session(
            request.session_id,
            db
        )

        if session.user_id != current_user.id :

            raise HTTPException(
                status_code=403,
                detail="You are not authorized to access this interview"
            )

        if session.status == InterviewStatus.COMPLETED.value:

            raise HTTPException(
                status_code=400,
                detail="Interview has already been completed."
            )

        try:

            user_message = InterviewMessage(
                session_id=request.session_id,
                sender=MessageSender.USER.value,
                message=request.answer
            )

            db.add(user_message)

            db.flush()

            conversation = self._get_conversation(
                request.session_id,
                db
            )

            if session.current_question >= session.max_questions:

                return self._complete_interview(
                    session=session,
                    conversation=conversation,
                    db=db
                )

            return self._continue_interview(
                session=session,
                conversation=conversation,
                db=db
            )
        except HTTPException:
            raise

        except Exception as e:

            db.rollback()

            raise HTTPException(
                status_code=500,
                detail=f"Interview evaluation failed: {str(e)}"
            )