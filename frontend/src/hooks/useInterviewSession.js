import { useEffect, useState } from "react";

function useInterviewSession(location, navigate) {

    const [sessionId, setSessionId] = useState(null);

    const [role, setRole] = useState("");

    const [question, setQuestion] = useState("");

    const [questionNumber, setQuestionNumber] = useState(1);

    const [totalQuestions, setTotalQuestions] = useState(0);

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {

        let currentInterview = JSON.parse(
            sessionStorage.getItem("interview")
        );

        if (!currentInterview && location.state) {

            sessionStorage.setItem(
                "interview",
                JSON.stringify(location.state)
            );

            currentInterview = location.state;

        }

        if (!currentInterview) {

            navigate(
                "/dashboard",
                {
                    replace: true,
                }
            );

            return;

        }

        setSessionId(currentInterview.session_id);

        setRole(currentInterview.role);

        setQuestion(currentInterview.question);

        setQuestionNumber(
            currentInterview.question_number
        );

        setTotalQuestions(
            currentInterview.total_questions
        );

        setIsLoading(false);

    }, [location.state, navigate]);

    function updateInterview(response) {

        setQuestion(response.question);

        setQuestionNumber(
            response.question_number
        );

        setTotalQuestions(
            response.total_questions
        );

        sessionStorage.setItem(
            "interview",
            JSON.stringify({

                session_id: sessionId,

                role,

                question: response.question,

                question_number:
                    response.question_number,

                total_questions:
                    response.total_questions,

            })
        );

    }

    function clearInterview() {

        sessionStorage.removeItem(
            "interview"
        );

    }

    return {

        isLoading,

        sessionId,

        role,

        question,

        questionNumber,

        totalQuestions,

        updateInterview,

        clearInterview,

    };

}

export default useInterviewSession;