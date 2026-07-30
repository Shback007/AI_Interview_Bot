import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { register as registerUser } from "../services/authService";

import InterviewCard from "../components/interview/InterviewCard";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

function Register() {

    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    async function handleRegister(event) {

        event.preventDefault();

        setError("");

        setLoading(true);

        try {

            await registerUser({

                full_name: fullName,
                email,
                password,

            });

            navigate("/login", {
                state: {
                    message: "Account created successfully! Please log in.",
                },
            });

        } catch (error) {

            console.error(error);

            setError("Registration failed. Please try again.");

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

            <InterviewCard>

                <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
                    Create Account
                </h1>

                <p className="text-center text-gray-500 mb-8">
                    Register to start practicing AI-powered interviews
                </p>

                <form onSubmit={handleRegister}>

                    <Input
                        label="Full Name"
                        placeholder="Enter your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        required
                    />

                    <Input
                        label="Email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <Input
                        label="Password"
                        type="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (

                        <p className="text-red-500 text-sm mb-4">
                            {error}
                        </p>

                    )}

                    <Button
                        text={loading ? "Creating Account..." : "Register"}
                        type="submit"
                        disabled={loading}
                    />

                </form>

                <p className="text-center text-gray-600 mt-6">

                    Already have an account?{" "}

                    <Link
                        to="/login"
                        className="text-blue-600 hover:underline font-medium"
                    >
                        Login
                    </Link>

                </p>

            </InterviewCard>

        </div>

    );

}

export default Register;