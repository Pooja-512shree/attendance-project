import React, { useEffect, useState } from "react";
import api from "../services/api.js";
import Sidebar from "../components/Sidebar";
import "./EmployeeDashboard.css";

export default function EmployeeDashboard() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [checkingIn, setCheckingIn] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);

  // Load attendance
  const loadData = async () => {
    setLoading(true);
    try {
      const res = await api.get("/attendance/me");
      setRows(res.data.rows || []);
    } catch (err) {
      console.error("Error loading attendance:", err);
      alert("Failed to load attendance");
    }
    setLoading(false);
  };

  // Check-in
  const handleCheckIn = async () => {
    setCheckingIn(true);
    try {
      await api.post("/attendance/checkin", {
        date: new Date().toISOString().slice(0, 10),
        checkInTime: new Date().toISOString(),
      });

      alert("Checked in successfully!");
      await loadData();
    } catch (err) {
      alert("Check-in failed.");
      console.error(err);
    }
    setCheckingIn(false);
  };

  // Check-out
  const handleCheckOut = async () => {
    setCheckingOut(true);

    try {
      const today = new Date().toISOString().slice(0, 10);

      const todayRecord = rows
        .filter((r) => r.date === today)
        .sort((a, b) => new Date(b.checkInTime) - new Date(a.checkInTime))[0];

      if (!todayRecord) {
        alert("No check-in record found for today.");
        setCheckingOut(false);
        return;
      }

      await api.post("/attendance/checkout", {
        id: todayRecord._id,
        checkOutTime: new Date().toISOString(),
      });

      alert("Checked out successfully!");
      await loadData();
    } catch (err) {
      alert("Check-out failed.");
      console.error(err);
    }

    setCheckingOut(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div style={{ display: "flex" }}>
      {/* Sidebar */}
      <Sidebar
        onLogout={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      />

      {/* Main content */}
      <div className="dashboard-container fade">
        <header className="header">
          <h2>Employee Dashboard</h2>
        </header>

        {/* Buttons */}
        <div className="actions">
          <button
            className="primary-btn"
            onClick={handleCheckIn}
            disabled={checkingIn}
          >
            {checkingIn ? "Checking In..." : "Check In"}
          </button>

          <button
            className="secondary-btn"
            onClick={handleCheckOut}
            disabled={checkingOut}
          >
            {checkingOut ? "Checking Out..." : "Check Out"}
          </button>
        </div>

        {/* Attendance Table */}
        <div className="table-container">
          {loading ? (
            <p className="loading">Loading attendance…</p>
          ) : rows.length === 0 ? (
            <p className="empty">No attendance records yet</p>
          ) : (
            <table className="attendance-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Check-In</th>
                  <th>Check-Out</th>
                  <th>Total Hours</th>
                </tr>
              </thead>

              <tbody>
                {rows.map((r) => (
                  <tr key={r._id}>
                    <td>{r.date}</td>
                    <td>
                      {r.checkInTime
                        ? new Date(r.checkInTime).toLocaleTimeString()
                        : "-"}
                    </td>
                    <td>
                      {r.checkOutTime
                        ? new Date(r.checkOutTime).toLocaleTimeString()
                        : "-"}
                    </td>
                    <td>{r.totalHours ?? "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
