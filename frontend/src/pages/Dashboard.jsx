import { useNavigate } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Button from "../components/common/Button";
import EmptyState from "../components/common/EmptyState";

import DashboardCard from "../components/dashboard/DashboardCard";
import StatCard from "../components/dashboard/StatCard";
import InterviewCard from "../components/interview/InterviewCard";
import HistoryCard from "../components/history/HistoryCard";

import useDashboard from "../hooks/useDashboard";

function Dashboard() {

    const navigate = useNavigate();

    const {
        history,
        loading,
        totalInterviews,
        averageScore,
        bestScore,
        recentInterviews,
    } = useDashboard();

    function handleStartInterview() {

        sessionStorage.removeItem("interview");

        navigate("/newinterview");

    }

    return (

        <>
            <Navbar />
            <div className="min-h-screen bg-gray-100 p-8">
                <div className="max-w-6xl mx-auto">
                    {/* Welcome */}
                    <InterviewCard>
                        <h1 className="text-4xl font-bold text-gray-800 mb-3">
                            Welcome Back 👋
                        </h1>

                        <p className="text-gray-500 mb-8">
                            Ready to sharpen your interview skills today?
                        </p>

                        <div className="max-w-sm">

                            <Button
                                text="Start New Interview"
                                onClick={handleStartInterview}
                            />

                        </div>

                    </InterviewCard>

                    {/* Statistics */}
                    <h2 className="text-2xl font-bold mt-10 mb-5">
                        Quick Statistics
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <StatCard
                            title="Interviews Taken"
                            value={totalInterviews}
                        />

                        <StatCard
                            title="Average Score"
                            value={
                                history.length
                                    ? `${averageScore}%`
                                    : "--"
                            }
                        />

                        <StatCard
                            title="Best Score"
                            value={
                                history.length
                                    ? `${bestScore}%`
                                    : "--"
                            }
                        />

                    </div>

                    {/* Quick Actions */}

                    <h2 className="text-2xl font-bold mt-10 mb-5">
                        Quick Actions
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <DashboardCard
                            icon="🎤"
                            title="Start Interview"
                            description="Begin a new AI-powered interview session."
                            onClick={handleStartInterview}
                        />

                        <DashboardCard
                            icon="📜"
                            title="Interview History"
                            description="View your previous interviews and reports."
                            onClick={() => navigate("/history")}
                        />

                    </div>

                    {/* Recent Interviews */}

                    <div className="flex justify-between items-center mt-10 mb-5">

                        <h2 className="text-2xl font-bold">
                            Recent Interviews
                        </h2>

                        <Button
                            text="View History"
                            onClick={() => navigate("/history")}
                            variant="outline"
                            fullWidth={false}
                        />

                    </div>

                    {

                        loading ? (

                            <p className="text-center text-gray-500">
                                Loading...
                            </p>

                        ) : history.length === 0 ? (

                            <EmptyState
                                title="No Interviews Yet"
                                message="Start your first interview to see your recent interviews and reports here."
                            />

                        ) : (

                            <div className="space-y-6">

                                {

                                    recentInterviews.map((interview) => (

                                        <HistoryCard
                                            key={interview.session_id}
                                            interview={interview}
                                        />

                                    ))

                                }

                            </div>

                        )

                    }

                </div>

            </div>

        </>

    );

}

export default Dashboard;