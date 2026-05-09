import { Routes, Route, Navigate } from "react-router-dom";

import AuthPage from "./pages/AuthPage.jsx";
import LandingPage from "./pages/LandingPage.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      {/* LandingPage */}
      <Route path="/" element={<LandingPage />} />
      {/* Login */}
      <Route path="/login" element={<AuthPage />} />

      {/* Catch-all: redirect unknown routes to root */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
