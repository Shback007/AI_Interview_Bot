from google import genai

from app.core.config import GEMINI_API_KEY

import json

from app.prompts import (
    FIRST_QUESTION_PROMPT,
    NEXT_QUESTION_PROMPT,
    ROLE_GUIDELINES,
    EVALUATION_PROMPT
)


class GeminiService:

    def __init__(self):

        self.client = genai.Client(
            api_key=GEMINI_API_KEY
        )

        self.model = "gemini-3.1-flash-lite"

    def _format_conversation(self, conversation):

        formatted = ""

        for message in conversation:

            formatted += (
                f"{message['sender']}:\n"
                f"{message['message']}\n\n"
            )

        return formatted

    def _get_role_guidelines(self, role):

        return ROLE_GUIDELINES.get(
            role,
            """
Choose interview topics naturally based on the candidate's role and experience.

Do not ask questions unrelated to the specified role.
"""
        )

    def generate_first_question(
        self,
        role,
        experience,
        difficulty
    ):

        prompt = FIRST_QUESTION_PROMPT.format(
            role=role,
            experience=experience,
            difficulty=difficulty,
            role_guidelines=self._get_role_guidelines(role)
        )

        response = self.client.models.generate_content(
            model=self.model,
            contents=prompt
        )

        return response.text.strip()

    def generate_next_question(
        self,
        conversation,
        role,
        experience,
        difficulty
    ):

        prompt = NEXT_QUESTION_PROMPT.format(
            role=role,
            experience=experience,
            difficulty=difficulty,
            role_guidelines=self._get_role_guidelines(role),
            conversation=self._format_conversation(conversation)
        )

        response = self.client.models.generate_content(
            model=self.model,
            contents=prompt
        )

        return response.text.strip()

    def evaluate_interview(
        self,
        conversation,
        role,
        experience,
        difficulty
    ):
        prompt = EVALUATION_PROMPT.format(
            role=role,
            experience=experience,
            difficulty=difficulty,
            conversation=self._format_conversation(conversation)
        )

        response = self.client.models.generate_content(
            model=self.model,
            contents= prompt
        )

        text = response.text.strip()

        # Remove markdown if Gemini accidentally returns it

        text = text.replace("```json", "")
        text = text.replace("```", "")
        text = text.strip()

        try:
            
            return json.loads(text)

        except json.JSONDecodeError:

            raise Exception(
                "Gemini returned an invalid evaluation response"
            )


gemini_service = GeminiService()