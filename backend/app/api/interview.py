from typing import List

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.dependencies import get_db

from app.models.user import User

from app.schemas.interview_schema import (
    InterviewRequest,
    InterviewResponse,
    AnswerRequest,
    AnswerResponse,
    InterviewHistoryResponse,
    InterviewReportDetailsResponse
)

from app.services.auth.dependencies import get_current_user
from app.services.interview.interview_service import interview_service


router = APIRouter()


@router.post(
    "/start",
    response_model=InterviewResponse
)
def start_interview(
    request: InterviewRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return interview_service.start_interview(
        request,
        current_user,
        db
    )


@router.post(
    "/answer",
    response_model=AnswerResponse
)
def submit_answer(
    request: AnswerRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return interview_service.submit_answer(
        request,
        current_user,
        db
    )


@router.get(
    "/history",
    response_model=List[InterviewHistoryResponse]
)
def get_interview_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return interview_service.get_interview_history(
        current_user,
        db
    )


@router.get(
    "/{session_id}/report",
    response_model=InterviewReportDetailsResponse
)
def get_interview_report(
    session_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return interview_service.get_interview_report(
        session_id,
        current_user,
        db
    )