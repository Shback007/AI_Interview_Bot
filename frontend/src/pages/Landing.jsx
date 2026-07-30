import { Link, Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Navbar from "../components/common/Navbar";
import FeatureCard from "../components/landing/FeatureCard";
import StepCard from "../components/landing/StepCard";
import Button from "../components/common/Button";

function Landing() {

    const { isAuthenticated } = useAuth();

    // Redirect logged-in users directly to dashboard
    if (isAuthenticated) {
        return <Navigate to="/dashboard" replace />;
    }

    return (

        <div className="min-h-screen bg-gray-100">

            <Navbar />

            {/* Hero Section */}

            <section className="max-w-7xl mx-auto px-6 py-24">

                <div className="text-center">

                    <h1 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">

                        Ace Your Technical
                        <span className="text-blue-600"> Interviews </span>
                        with AI

                    </h1>

                    <p className="mt-8 text-xl text-gray-600 max-w-3xl mx-auto">

                        Practice realistic AI-powered technical interviews,
                        receive detailed performance reports,
                        discover your strengths and weaknesses,
                        and prepare confidently for your dream job.

                    </p>

                    <div className="flex flex-col sm:flex-row justify-center gap-5 mt-12">

                        <Link to="/register">

                            <Button
                                text="Get Started"
                                fullWidth={false}
                            />

                        </Link>

                        <Link to="/login">

                            <button
                                className="
                                    px-8
                                    py-3
                                    rounded-lg
                                    border
                                    border-blue-600
                                    text-blue-600
                                    font-semibold
                                    hover:bg-blue-50
                                    transition
                                "
                            >
                                Login
                            </button>

                        </Link>

                    </div>

                </div>

            </section>

            {/* Features */}

            <section className="max-w-7xl mx-auto px-6 py-20">

                <h2 className="text-4xl font-bold text-center text-gray-800 mb-14">

                    Why Choose Our Platform?

                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    <FeatureCard
                        icon="🤖"
                        title="AI Generated Interviews"
                        description="Practice role-specific technical interviews generated dynamically using Artificial Intelligence."
                    />

                    <FeatureCard
                        icon="📊"
                        title="Detailed Reports"
                        description="Receive instant feedback, performance analysis, strengths, weaknesses, and improvement suggestions."
                    />

                    <FeatureCard
                        icon="📜"
                        title="Interview History"
                        description="Track every interview session, compare previous performances, and monitor your improvement."
                    />

                </div>

            </section>

            {/* How It Works */}

            <section className="bg-white py-20">

                <div className="max-w-7xl mx-auto px-6">

                    <h2 className="text-4xl font-bold text-center text-gray-800 mb-14">

                        How It Works

                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

                        <StepCard
                            number="1"
                            title="Register"
                            description="Create your account in just a few seconds."
                        />

                        <StepCard
                            number="2"
                            title="Configure Interview"
                            description="Choose your role, experience level and interview difficulty."
                        />

                        <StepCard
                            number="3"
                            title="Practice"
                            description="Answer AI-generated interview questions in real time."
                        />

                        <StepCard
                            number="4"
                            title="Analyze"
                            description="Review your detailed interview report and improve your skills."
                        />

                    </div>

                </div>

            </section>

            {/* Call To Action */}

            <section className="py-24">

                <div className="max-w-4xl mx-auto text-center px-6">

                    <h2 className="text-4xl font-bold text-gray-800 mb-6">

                        Ready to Land Your Dream Job?

                    </h2>

                    <p className="text-xl text-gray-600 mb-10">

                        Start practicing today with AI-powered technical interviews
                        and build confidence before your next real interview.

                    </p>

                    <div className="flex justify-center">

                        <Link to="/register">

                            <Button
                                text="Start Practicing Now"
                                fullWidth={false}
                            />

                        </Link>

                    </div>

                </div>

            </section>

            {/* Footer */}

            <footer className="border-t bg-white">

                <div className="max-w-7xl mx-auto px-6 py-8 text-center text-gray-500">

                    © 2026 AI Interview Platform. Built with React, FastAPI & Gemini AI.

                </div>

            </footer>

        </div>

    );

}

export default Landing;