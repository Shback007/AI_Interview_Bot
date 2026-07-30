from enum import Enum


class InterviewStatus(str, Enum):
    IN_PROGRESS = "IN_PROGRESS"
    COMPLETED = "COMPLETED"

class MessageSender(str, Enum):
    AI = "AI"
    USER = "USER"