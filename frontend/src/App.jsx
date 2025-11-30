import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";

// Dark Mode CSS class is added to <body>
import "./DarkMode.css";

export default function App() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  const location = useLocation();

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("darkMode", "false");
    }
  }, [darkMode]);

  // Check login before entering dashboards
  const isLoggedIn = !!localStorage.getItem("token");
  const role = localStorage.getItem("role"); // "employee" or "manager"

  return (
    <div>
      {/* DARK MODE TOGGLE BUTTON */}
      {location.pathname !== "/" && (
        <button
          className="dark-toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "🌞 Light Mode" : "🌙 Dark Mode"}
        </button>
      )}

      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/employee"
          element={
            isLoggedIn && role === "employee" ? (
              <EmployeeDashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        <Route
          path="/manager"
          element={
            isLoggedIn && role === "manager" ? (
              <ManagerDashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Any unknown URL → redirect to login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}
