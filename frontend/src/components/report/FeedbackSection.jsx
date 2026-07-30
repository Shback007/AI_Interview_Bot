import {
    ThumbsUp,
    ThumbsDown,
    MessageSquareText,
} from "lucide-react";

function FeedbackSection({

    strengths,

    weaknesses,

    feedback,

}) {

    return (

        <div className="space-y-8">

            <div>

                <div className="flex items-center gap-2 mb-3">

                    <ThumbsUp
                        className="text-green-600"
                    />

                    <h2 className="text-xl font-semibold">

                        Strengths

                    </h2>

                </div>

                <ul className="list-disc pl-6 space-y-2">

                    {

                        strengths.map(

                            (item, index) => (

                                <li key={index}>

                                    {item}

                                </li>

                            )

                        )

                    }

                </ul>

            </div>

            <div>

                <div className="flex items-center gap-2 mb-3">

                    <ThumbsDown
                        className="text-red-600"
                    />

                    <h2 className="text-xl font-semibold">

                        Weaknesses

                    </h2>

                </div>

                <ul className="list-disc pl-6 space-y-2">

                    {

                        weaknesses.map(

                            (item, index) => (

                                <li key={index}>

                                    {item}

                                </li>

                            )

                        )

                    }

                </ul>

            </div>

            <div>

                <div className="flex items-center gap-2 mb-3">

                    <MessageSquareText
                        className="text-blue-600"
                    />

                    <h2 className="text-xl font-semibold">

                        Overall Feedback

                    </h2>

                </div>

                <p className="text-gray-700 leading-7">

                    {feedback}

                </p>

            </div>

        </div>

    );

}

export default FeedbackSection;