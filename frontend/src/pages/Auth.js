import React, { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = async () => {
    try {
      if (isLogin) {
        const res = await api.post("/login", { email, password });
        localStorage.setItem("token", res.data.token);
        navigate("/dashboard");
      } else {
        await api.post("/signup", { email, password });
        alert("Signup successful 🎉 Now login");
        setIsLogin(true);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>

      <div style={styles.card}>
        <h1>🌍 AgroVision</h1>
        <p style={{ opacity: 0.7 }}>
          Satellite-Based Crop Advisory
        </p>

        <input
          type="email"
          placeholder="📧 Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="🔑 Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
        />

        <button style={styles.button} onClick={handleSubmit}>
          {isLogin ? "🚀 Login" : "✨ Signup"}
        </button>

        <p
          style={styles.toggle}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "New here? Create account"
            : "Already registered? Login"}
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    backgroundImage:
      "url('https://images.unsplash.com/photo-1501004318641-b39e6451bec6')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    position: "relative",
  },
  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
  },
  card: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    background: "rgba(15, 23, 42, 0.95)",
    padding: "40px",
    borderRadius: "16px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0 0 40px rgba(0,0,0,0.8)",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "none",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    background: "#22c55e",
    border: "none",
    borderRadius: "8px",
    color: "#000",
    fontWeight: "600",
  },
  toggle: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#38bdf8",
    cursor: "pointer",
  },
};

export default Auth;
