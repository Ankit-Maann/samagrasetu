import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import RoleSelect from "./pages/RoleSelect";
import Students from "./pages/Students";
import Citizen from "./pages/Citizen";
import Society from "./pages/Society"; // Previously SocialWorker

// Simple auth check
const isLoggedIn = () => Boolean(localStorage.getItem("user"));

export default function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      {/* Protected Routes */}
      <Route
        path="/role"
        element={isLoggedIn() ? <RoleSelect /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/student"
        element={isLoggedIn() ? <Students /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/citizen"
        element={isLoggedIn() ? <Citizen /> : <Navigate to="/login" replace />}
      />
      <Route
        path="/society"
        element={isLoggedIn() ? <Society /> : <Navigate to="/login" replace />}
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
