import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    setLoading(true);

    const res = await api.post("/users/login", { email, password });

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));
    localStorage.setItem("role", res.data.user.role); // <-- IMPORTANT FIX

    if (res.data.user.role === "manager") {
      navigate("/manager");
    } else {
      navigate("/employee");
    }

  } catch (err) {
    alert("Invalid credentials. Try again.");
  }
  setLoading(false);
};


  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h2 style={styles.title}>Attendance Login</h2>

        <form onSubmit={handleLogin} style={styles.form}>
          <input
            type="email"
            placeholder="Email"
            style={styles.input}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #74ebd5, #ACB6E5)",
  },
  card: {
    width: "90%",
    maxWidth: "400px",
    padding: "30px",
    borderRadius: "20px",
    background: "rgba(255, 255, 255, 0.25)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    backdropFilter: "blur(12px)",
    textAlign: "center",
  },
  title: {
    color: "#ffffff",
    fontSize: "1.6rem",
    fontWeight: "700",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
  },
  button: {
    padding: "12px",
    borderRadius: "10px",
    border: "none",
    background: "#2155CD",
    color: "#fff",
    fontSize: "1rem",
    cursor: "pointer",
    transition: "0.2s",
  },
};
