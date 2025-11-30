import React, { useState } from "react";
import api from "../services/api";

export default function ManagerDashboard() {
  const [date, setDate] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    if (!date) return alert("Select a date first!");

    try {
      setLoading(true);

      // call your backend (adjust path if needed)
      const res = await api.get(`/attendance/bydate?date=${date}`);

      // inspect response during development:
      console.log("attendance response:", res.data);

      // some backends return { rows: [...] } or just an array
      const newRows = res.data.rows ?? res.data ?? [];
      setRows(newRows);
    } catch (err) {
      console.error("Error fetching attendance:", err);
      alert("Error fetching data");
    } finally {
      setLoading(false);
    }
  };

  // helper: robust lookup for employee name/id from various shapes
  const getEmployeeName = (r) =>
    r.user?.name ??
    r.user?.fullName ??
    r.employeeId?.name ??
    r.employee?.name ??
    r.employeeName ??
    r.name ??
    "—";

  const getEmployeeCode = (r) =>
    r.user?.employeeId ??
    r.employeeId?.employeeId ??
    r.employee?.employeeId ??
    r.employeeCode ??
    r.empId ??
    "—";

  const formatDateTime = (val) => {
    if (!val) return "—";
    try {
      return new Date(val).toLocaleString();
    } catch {
      return val;
    }
  };

  const calcTotalHours = (r) => {
    // prefer backend value if provided
    if (typeof r.totalHours === "number") return r.totalHours.toFixed(2);

    if (r.checkInTime && r.checkOutTime) {
      const inT = new Date(r.checkInTime);
      const outT = new Date(r.checkOutTime);
      if (!isNaN(inT) && !isNaN(outT) && outT > inT) {
        const hours = (outT - inT) / (1000 * 60 * 60);
        return hours.toFixed(2);
      }
    }
    return "—";
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Manager Dashboard</h2>

        <div style={styles.inputRow}>
          <input
            type="date"
            value={date}
            style={styles.dateInput}
            onChange={(e) => setDate(e.target.value)}
          />

          <button style={styles.button} onClick={fetchData} disabled={loading}>
            {loading ? "Loading..." : "View Attendance"}
          </button>
        </div>

        {rows.length === 0 ? (
          <p style={styles.empty}>No records found.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Employee ID</th>
                <th>Date</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Total Hours</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((r, i) => {
                const key = r._id ?? r.id ?? `${getEmployeeCode(r)}-${i}`;

                return (
                  <tr key={key}>
                    <td>{getEmployeeName(r)}</td>
                    <td>{getEmployeeCode(r)}</td>
                    <td>{r.date ?? "—"}</td>

                    <td>{formatDateTime(r.checkInTime)}</td>

                    <td>{formatDateTime(r.checkOutTime)}</td>

                    <td>{calcTotalHours(r)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ----------------------- STYLES ----------------------- */

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to bottom right, #e8f1ff, #ffffff)",
    display: "flex",
    justifyContent: "center",
    paddingTop: "40px",
  },
  card: {
    width: "90%",
    maxWidth: "900px",
    background: "#fff",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0px 8px 25px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#2155CD",
  },
  inputRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  dateInput: {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "10px 20px",
    background: "#2155CD",
    color: "#fff",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },
  empty: {
    textAlign: "center",
    padding: "20px",
    color: "#777",
  },
};
