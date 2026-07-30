import { useLocation, useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import Navbar from "../components/common/Navbar";
import InterviewHeader from "../components/interview/InterviewHeader";
import ProgressBar from "../components/interview/ProgressBar";
import QuestionCard from "../components/interview/QuestionCard";
import AnswerBox from "../components/interview/AnswerBox";
import Button from "../components/common/Button";

import useInterviewSession from "../hooks/useInterviewSession";
import useInterview from "../hooks/useInterview";

function Interview() {

    const navigate = useNavigate();

    const location = useLocation();

    const interviewSession = useInterviewSession(
        location,
        navigate
    );

    const {

        answer,

        setAnswer,

        loading,

        error,

        handleNextQuestion,

    } = useInterview(
        interviewSession,
        navigate
    );

    const {

        role,

        question,

        questionNumber,

        totalQuestions,

    } = interviewSession;

    return (

        <>

            <Navbar />

            <div className="min-h-screen bg-gray-100 py-10">

                <div className="max-w-4xl mx-auto px-4">

                    <InterviewHeader
                        role={role}
                        currentQuestion={questionNumber}
                        totalQuestions={totalQuestions}
                    />

                    <ProgressBar
                        current={questionNumber}
                        total={totalQuestions}
                    />

                    {

                        error && (

                            <div className="mb-6 rounded-lg border border-red-300 bg-red-50 p-3 text-red-700">

                                {error}

                            </div>

                        )

                    }

                    <QuestionCard
                        question={question}
                    />

                    <AnswerBox
                        answer={answer}
                        onChange={(e) =>
                            setAnswer(e.target.value)
                        }
                    />

                    <div className="flex justify-end mt-8">

                        <Button
                            text={
                                loading
                                    ? "Submitting..."
                                    : questionNumber === totalQuestions
                                    ? "Finish Interview"
                                    : "Next Question"
                            }
                            onClick={handleNextQuestion}
                            disabled={loading}
                            icon={
                                <ChevronRight size={18} />
                            }
                            iconPosition="right"
                            variant="primary"
                            fullWidth={false}
                        />

                    </div>

                </div>

            </div>

        </>

    );

}

export default Interview;