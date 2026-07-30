import { Link, useNavigate } from "react-router-dom";

import {
    Bot,
    LayoutDashboard,
    History,
    PlayCircle,
    LogIn,
    UserPlus,
    LogOut,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function Navbar() {

    const { isAuthenticated, logout } = useAuth();

    const navigate = useNavigate();

    function handleLogout() {
        logout();
    }

    return (

        <nav className="bg-white shadow-sm border-b">

            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo */}

                <Link
                    to={isAuthenticated ? "/dashboard" : "/"}
                    className="flex items-center gap-2 text-blue-600 font-bold text-2xl"
                >

                    <Bot size={32} />

                    <span>AI Interview Platform</span>

                </Link>

                {/* Navigation */}

                <div className="flex items-center gap-6">

                    {isAuthenticated ? (

                        <>

                            <Link
                                to="/dashboard"
                                className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
                            >

                                <LayoutDashboard size={18} />

                                Dashboard

                            </Link>

                            <Link
                                to="/newinterview"
                                className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
                            >

                                <PlayCircle size={18} />

                                New Interview

                            </Link>

                            <Link
                                to="/history"
                                className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
                            >

                                <History size={18} />

                                History

                            </Link>

                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-red-600 hover:text-red-700 transition"
                            >

                                <LogOut size={18} />

                                Logout

                            </button>

                        </>

                    ) : (

                        <>

                            <Link
                                to="/login"
                                className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
                            >

                                <LogIn size={18} />

                                Login

                            </Link>

                            <Link
                                to="/register"
                                className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                            >

                                <UserPlus size={18} />

                                Register

                            </Link>

                        </>

                    )}

                </div>

            </div>

        </nav>

    );

}

export default Navbar;