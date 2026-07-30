from app.database.database import Base
from app.database.database import engine

# Import every model here
from app.models.user import User
from app.models.interview_session import InterviewSession
from app.models.interview_message import InterviewMessage
from app.models.interview_report import InterviewReport


def init_db():
    Base.metadata.create_all(bind=engine)