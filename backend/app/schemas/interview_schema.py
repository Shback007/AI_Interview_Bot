from datetime import datetime
from typing import Optional

from pydantic import BaseModel


class InterviewRequest(BaseModel):
    role: str
    experience: str
    difficulty: str


class InterviewResponse(BaseModel):

    session_id: int

    role: str

    question: str

    question_number: int

    total_questions: int


class AnswerRequest(BaseModel):

    session_id: int

    answer: str


class AnswerResponse(BaseModel):

    completed: bool

    session_id: int

    question: Optional[str] = None

    question_number: Optional[int] = None

    total_questions: Optional[int] = None

    message: Optional[str] = None


class InterviewReportDetailsResponse(BaseModel):

    session_id: int

    role: str

    experience: str

    difficulty: str

    completed_at: datetime

    overall_score: int

    technical_score: int

    communication_score: int

    problem_solving_score: int

    recommendation: str

    strengths: list[str]

    weaknesses: list[str]

    feedback: str


class InterviewHistoryResponse(BaseModel):

    session_id: int

    role: str

    experience: str

    difficulty: str

    completed_at: datetime

    overall_score: int

    recommendation: str