import { useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";

import Navbar from "../components/common/Navbar";
import Dropdown from "../components/common/Dropdown";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import InterviewCard from "../components/interview/InterviewCard";

function NewInterview() {

    const navigate = useNavigate();

    const [role, setRole] = useState("SDET");
    const [customRole, setCustomRole] = useState("");

    const [experience, setExperience] = useState("Fresher");
    const [difficulty, setDifficulty] = useState("Medium");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function startInterview() {

        const finalRole =
            role === "Other"
                ? customRole.trim()
                : role;

        if (!finalRole) {
            setError("Please enter a custom role or topic.");
            return;
        }

        try {

            setLoading(true);
            setError("");

            const response = await api.post("/interview/start", {
                role: finalRole,
                experience,
                difficulty,
            });

            sessionStorage.setItem(
                "interview",
                JSON.stringify(response.data)
            )

            navigate("/interview", {
                state: response.data,
            });

        } catch (err) {

            console.error(err);

            setError(
                err.response?.data?.detail ||
                "Unable to generate interview. Please try again."
            );

        } finally {

            setLoading(false);

        }
    }

    return (

        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

                <InterviewCard>

                    <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
                        AI Interview Platform
                    </h1>

                    <p className="text-center text-gray-500 mb-8">
                        Configure your interview and let AI generate a personalized interview based on your selected role, experience, and difficulty level.
                    </p>

                    {error && (
                        <div className="mb-6 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-700">
                            {error}
                        </div>
                    )}

                    <Dropdown
                        label="Role"
                        value={role}
                        onChange={(e) => {

                            setRole(e.target.value);

                            if (e.target.value !== "Other") {
                                setCustomRole("");
                            }

                        }}
                        disabled={loading}
                        options={[
                            "SDET",
                            "Python Developer",
                            "Java Developer",
                            "Frontend Developer",
                            "Backend Developer",
                            "AI Engineer",
                            "Other",
                        ]}
                    />

                    {role === "Other" && (

                        <Input
                            label="Custom Role / Topic"
                            type="text"
                            placeholder="e.g. Flutter Developer, DevOps Engineer, Salesforce Developer"
                            value={customRole}
                            onChange={(e) => setCustomRole(e.target.value)}
                            disabled={loading}
                            required
                        />

                    )}

                    <Dropdown
                        label="Experience"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        disabled={loading}
                        options={[
                            "Fresher",
                            "1-2 Years",
                            "3-5 Years",
                            "5+ Years",
                        ]}
                    />

                    <Dropdown
                        label="Difficulty"
                        value={difficulty}
                        onChange={(e) => setDifficulty(e.target.value)}
                        disabled={loading}
                        options={[
                            "Easy",
                            "Medium",
                            "Hard",
                        ]}
                    />

                    <div className="mt-8">

                        <Button
                            text={
                                loading
                                    ? "Generating Interview..."
                                    : "Start Interview"
                            }
                            onClick={startInterview}
                            disabled={loading}
                        />

                    </div>

                    {loading && (
                        <p className="mt-4 text-center text-sm text-gray-500">
                            AI is generating your interview questions. Please wait...
                        </p>
                    )}

                </InterviewCard>

            </div>

        </>

    );
}

export default NewInterview;