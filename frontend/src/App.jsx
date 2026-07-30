import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Interview from "./pages/Interview";
import History from "./pages/History";
import Report from "./pages/Report";
import NotFound from "./pages/NotFound";
import NewInterview from "./pages/NewInterview";
import ProtectedRoute from "./components/common/ProtectedRoute";

function App() {
  return (
    <Routes>

    {/* Public Routes */}

    <Route path="/" element={<Landing />} />

    <Route path="/login" element={<Login />} />

    <Route path="/register" element={<Register />} />

    {/* Protected Routes */}

    <Route
        path="/dashboard"
        element={
            <ProtectedRoute>
                <Dashboard />
            </ProtectedRoute>
        }
    />

    <Route
        path="/newinterview"
        element={
            <ProtectedRoute>
                <NewInterview />
            </ProtectedRoute>
        }
    />

    <Route
        path="/interview"
        element={
            <ProtectedRoute>
                <Interview />
            </ProtectedRoute>
        }
    />

    <Route
        path="/history"
        element={
            <ProtectedRoute>
                <History />
            </ProtectedRoute>
        }
    />

    <Route
        path="/report/:sessionId"
        element={
            <ProtectedRoute>
                <Report />
            </ProtectedRoute>
        }
    />

    <Route path="*" element={<NotFound />} />

</Routes>
  );
}

export default App;