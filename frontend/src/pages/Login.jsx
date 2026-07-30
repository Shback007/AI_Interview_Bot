import { useState } from "react";
import { Link, useNavigate, useLocation} from "react-router-dom";

import { login as loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

import InterviewCard from "../components/interview/InterviewCard";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

function Login() {

    const navigate = useNavigate();

    const location = useLocation();

    const successMessage = location.state?.message;

    const { login } = useAuth();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    async function handleLogin(event) {

        event.preventDefault();

        setError("");

        setLoading(true);

        try {

            const response = await loginUser({

                email,
                password,

            });

            login(response.access_token);

            navigate("/dashboard");

        } catch (error) {

            console.error(error);

            setError("Invalid email or password.");

        } finally {

            setLoading(false);

        }

    }

    return (

        <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

            <InterviewCard>

                <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
                    Welcome Back
                </h1>

                <p className="text-center text-gray-500 mb-8">
                    Sign in to continue your AI Interview practice
                </p>

                <form onSubmit={handleLogin}>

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
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {successMessage && (
                        <div className="mb-4 rounded-lg border border-green-300 bg-green-100 p-3">

                            <p className="text-sm font-medium text-green-700">
                                {successMessage}
                            </p>

                        </div>
                    )}

                    {error && (

                        <p className="text-red-500 text-sm mb-4">
                            {error}
                        </p>

                    )}

                    <Button
                        text={loading ? "Logging in..." : "Login"}
                        type="submit"
                        disabled={loading}
                    />

                </form>

                <p className="text-center text-gray-600 mt-6">

                    Don't have an account?{" "}

                    <Link
                        to="/register"
                        className="text-blue-600 hover:underline font-medium"
                    >
                        Register
                    </Link>

                </p>

            </InterviewCard>

        </div>

    );

}

export default Login;