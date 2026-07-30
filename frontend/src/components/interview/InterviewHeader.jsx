function InterviewHeader({
    role,
    currentQuestion,
    totalQuestions,
}) {

    return (

        <div className="mb-6">

            <h1 className="text-3xl font-bold text-gray-900">
                {role} Interview
            </h1>

            <p className="mt-2 text-gray-500">
                Question {currentQuestion} of {totalQuestions}
            </p>

        </div>

    );

}

export default InterviewHeader;