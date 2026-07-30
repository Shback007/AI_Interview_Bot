import { useState } from "react";

import api from "../services/api";

function useInterview(interviewSession, navigate) {

    const {
        sessionId,
        role,
        updateInterview,
        clearInterview
    } = interviewSession;

    const [answer, setAnswer] = useState("");

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    async function handleNextQuestion() {

        if(!answer.trim()){

            setError("Please answer the question before continuing.");

            return;
        }

        try {

            setLoading(true);

            setError("");

            const response = await api.post(
                "/interview/answer",
                {
                    session_id: sessionId,
                    answer,
                }
            );

            if (response.data.completed) {

                clearInterview();

                navigate(
                    `/report/${response.data.session_id}`
                );

                return;
            }

            updateInterview(response.data);

            setAnswer("");
        }

        catch(err) {

            console.error(err);

            setError(

                err.response?.data?.detail ||

                "Unable to submit answer."
            );
        }

        finally {
            
            setLoading(false);

        }
    }

    return {
        answer,
        setAnswer,
        loading,
        error,
        handleNextQuestion,
    };
}

export default useInterview;