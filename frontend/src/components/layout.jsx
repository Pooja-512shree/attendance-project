import React from "react";
import { FaHome, FaSignOutAlt } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="layout-container">
      <aside className="sidebar">
        <h2 className="title">Attendance</h2>
        <Link to="/employee" className="menu-item">
          <FaHome /> Dashboard
        </Link>
        <button onClick={logout} className="menu-item logout">
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      <main className="content">{children}</main>

      <style>{`
        .layout-container { display: flex; height: 100vh; }
        .sidebar {
          width: 230px;
          background: #bdbdbd;
          padding: 20px;
        }
        .title { color: #fff; margin-bottom: 30px; }
        .menu-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px;
          margin-bottom: 10px;
          background: #ccc;
          border-radius: 6px;
          cursor: pointer;
          text-decoration: none;
          color: black;
        }
        .logout {
          background: #ff9e9e;
        }
        .content {
          width: 100%;
          padding: 40px;
        }
      `}</style>
    </div>
  );
}
