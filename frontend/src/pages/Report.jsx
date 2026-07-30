import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Award,
} from "lucide-react";

import useReport from "../hooks/useReport";

import Navbar from "../components/common/Navbar";
import Button from "../components/common/Button";

import ScoreCard from "../components/report/ScoreCard";
import RecommendationBadge from "../components/report/RecommendationBadge";
import FeedbackSection from "../components/report/FeedbackSection";

function Report() {

    const { sessionId } = useParams();

    const navigate = useNavigate();

    const {
        report,
        loading,
        error,
    } = useReport(sessionId);

    if (loading) {

        return (

            <>
                <Navbar />

                <div className="min-h-screen flex justify-center items-center">

                    <p className="text-lg text-gray-500">

                        Loading Report...

                    </p>

                </div>

            </>

        );

    }

    if (error) {

        return (

            <>
                <Navbar />

                <div className="min-h-screen flex justify-center items-center">

                    <div className="bg-red-100 border border-red-300 text-red-700 rounded-lg p-5">

                        {error}

                    </div>

                </div>

            </>

        );

    }

    return (

        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 py-10">

                <div className="max-w-6xl mx-auto px-4">

                    <div className="bg-white rounded-xl shadow-md p-8 mb-8">

                        <div className="flex items-center gap-3 mb-4">

                            <Award
                                size={30}
                                className="text-blue-600"
                            />

                            <h1 className="text-3xl font-bold">

                                Interview Report

                            </h1>

                        </div>

                        <p className="text-gray-600">

                            {report.role} • {report.experience} • {report.difficulty}

                        </p>

                        <p className="text-gray-500 mt-2">

                            Completed on{" "}
                            {new Date(report.completed_at).toLocaleString(
                                "en-IN",
                                {
                                    day: "numeric",
                                    month: "short",
                                    year: "numeric",
                                    hour: "numeric",
                                    minute: "2-digit",
                                    hourCycle: "h24",
                                }
                            )}

                        </p>

                    </div>

                    <div className="bg-white rounded-xl shadow-md p-8 mb-8 text-center">

                        <p className="text-gray-500 text-lg">

                            Overall Score

                        </p>

                        <h2 className="text-7xl font-bold text-blue-600 mt-3">

                            {report.overall_score}

                        </h2>

                        <p className="text-gray-500 mt-2">

                            out of 100

                        </p>

                    </div>

                    <div className="grid md:grid-cols-3 gap-6 mb-8">

                        <ScoreCard
                            title="Technical"
                            score={report.technical_score}
                        />

                        <ScoreCard
                            title="Communication"
                            score={report.communication_score}
                        />

                        <ScoreCard
                            title="Problem Solving"
                            score={report.problem_solving_score}
                        />

                    </div>

                    <div className="bg-white rounded-xl shadow-md p-8 mb-8">

                        <h2 className="text-2xl font-semibold mb-4">

                            Recommendation

                        </h2>

                        <RecommendationBadge
                            recommendation={report.recommendation}
                        />

                    </div>

                    <div className="bg-white rounded-xl shadow-md p-8 mb-8">

                        <FeedbackSection
                            strengths={report.strengths}
                            weaknesses={report.weaknesses}
                            feedback={report.feedback}
                        />

                    </div>

                    <div className="flex justify-start">

                        <Button
                            text="Back to Dashboard"
                            onClick={() => navigate("/dashboard")}
                            icon={<ArrowLeft size={18} />}
                            iconPosition="left"
                            variant="outline"
                            fullWidth={false}
                        />

                    </div>

                </div>

            </div>

        </>

    );

}

export default Report;