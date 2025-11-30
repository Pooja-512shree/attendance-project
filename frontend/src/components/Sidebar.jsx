// src/components/Sidebar.jsx
import React from "react";
import { FaHome, FaSignOutAlt, FaUser } from "react-icons/fa";

export default function Sidebar({ onLogout }) {
  return (
    <div style={styles.sidebar}>
      <h2 style={styles.title}>Attendance</h2>

      <button style={styles.menuBtn}>
        <FaHome style={styles.icon} />
        Dashboard
      </button>

      <button style={styles.logoutBtn} onClick={onLogout}>
        <FaSignOutAlt style={styles.icon} />
        Logout
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "220px",
    background: "#f1f1f1",
    height: "100vh",
    padding: "20px",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    position: "fixed",
    top: 0,
    left: 0,
  },
  title: {
    marginBottom: "20px",
  },
  menuBtn: {
    padding: "12px 15px",
    border: "none",
    borderRadius: "6px",
    background: "white",
    fontSize: "15px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  logoutBtn: {
    padding: "12px 15px",
    border: "none",
    borderRadius: "6px",
    background: "#ff6565",
    color: "white",
    fontSize: "15px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "auto",
  },
  icon: {
    fontSize: "18px",
  },
};
