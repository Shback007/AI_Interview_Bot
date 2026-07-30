import { CircleHelp } from "lucide-react";

function QuestionCard({
    question,
}) {

    return (

        <div className="bg-white rounded-xl shadow-md p-6 mb-8">

            <div className="flex items-center gap-3 mb-4">

                <CircleHelp
                    size={24}
                    className="text-blue-600"
                />

                <h2 className="text-xl font-semibold text-gray-800">
                    Question
                </h2>

            </div>

            <p className="text-gray-700 leading-8 text-lg">

                {question}

            </p>

        </div>

    );

}

export default QuestionCard;