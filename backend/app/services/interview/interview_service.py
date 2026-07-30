from app.models.user import User

from app.services.interview.creator import InterviewCreator
from app.services.interview.processor import InterviewProcessor
from app.services.interview.report_service import InterviewReportService


class InterviewService:

    def __init__(self):

        self.creator = InterviewCreator()

        self.processor = InterviewProcessor()

        self.report = InterviewReportService()

    def start_interview(
        self,
        request,
        current_user: User,
        db
    ):

        return self.creator.start_interview(
            request,
            current_user,
            db
        )

    def submit_answer(
        self,
        request,
        current_user: User,
        db
    ):

        return self.processor.submit_answer(
            request,
            current_user,
            db
        )

    def get_interview_report(
        self,
        session_id,
        current_user: User,
        db
    ):

        return self.report.get_interview_report(
            session_id,
            current_user,
            db
        )

    def get_interview_history(
        self,
        current_user: User,
        db
    ):

        return self.report.get_interview_history(
            current_user,
            db
        )


interview_service = InterviewService()