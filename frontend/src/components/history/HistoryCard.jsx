import { useNavigate } from "react-router-dom";

import {
    Briefcase,
    Trophy,
    CalendarDays,
    BarChart3,
} from "lucide-react";

import Button from "../common/Button";

function HistoryCard({ interview }) {

    const navigate = useNavigate();

    const recommendationColor = {
        Hire: "bg-green-100 text-green-700",
        Consider: "bg-yellow-100 text-yellow-700",
        "No Hire": "bg-red-100 text-red-700",
    };

    return (

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow duration-300">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                {/* Left Section */}

                <div className="flex-1">

                    <h2 className="text-2xl font-bold text-gray-800">

                        {interview.role}

                    </h2>

                    <div className="mt-4 space-y-2 text-gray-600">

                        <p className="flex items-center gap-2">

                            <Briefcase size={18} />

                            <span>

                                <strong>Experience:</strong>{" "}
                                {interview.experience}

                            </span>

                        </p>

                        <p className="flex items-center gap-2">

                            <BarChart3 size={18} />

                            <span>

                                <strong>Difficulty:</strong>{" "}
                                {interview.difficulty}

                            </span>

                        </p>

                        <p className="flex items-center gap-2">

                            <Trophy size={18} />

                            <span>

                                <strong>Overall Score:</strong>{" "}
                                <span className="font-bold text-blue-600">

                                    {interview.overall_score}/100

                                </span>

                            </span>

                        </p>

                        <p>

                            <strong>Recommendation:</strong>{" "}

                            <span
                                className={`inline-block ml-2 px-3 py-1 rounded-full text-sm font-semibold ${
                                    recommendationColor[
                                        interview.recommendation
                                    ] ||
                                    "bg-gray-100 text-gray-700"
                                }`}
                            >

                                {interview.recommendation}

                            </span>

                        </p>

                        <p className="flex items-center gap-2">

                            <CalendarDays size={18} />

                            <span>

                                <strong>Completed:</strong>{" "}

                                {new Date(
                                    interview.completed_at
                                ).toLocaleDateString(
                                    "en-IN",
                                    {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                    }
                                )}

                            </span>

                        </p>

                    </div>

                </div>

                {/* Right Section */}

                <div className="flex items-center">

                    <Button
                        text="View Report"
                        onClick={() =>
                            navigate(
                                `/report/${interview.session_id}`
                            )
                        }
                        fullWidth={false}
                    />

                </div>

            </div>

        </div>

    );

}

export default HistoryCard;