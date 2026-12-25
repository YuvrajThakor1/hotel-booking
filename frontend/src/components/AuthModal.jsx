import React, { useState } from "react";
import { loginUser, registerUser } from "../services/api";

export default function AuthModal({ onClose, onLoginSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [successAlert, setSuccessAlert] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessAlert("");
    setLoading(true);

    try {
      if (isLogin) {
        const res = await loginUser({
          email: formData.email,
          password: formData.password,
        });

        localStorage.setItem("jwt_token", res.data.token);
        onLoginSuccess(res.data.user);
        onClose();
      } else {
        await registerUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });

        setIsLogin(true);
        setSuccessAlert("Account created successfully! Please enter your password to sign in.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Authentication failed. Please verify your credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0, 0, 0, 0.75)",
      backdropFilter: "blur(6px)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: "var(--bg-card)",
        padding: "32px",
        borderRadius: "var(--radius-lg)",
        width: "90%",
        maxWidth: "400px",
        color: "var(--text-main)",
        border: "1px solid var(--border-color)",
        boxShadow: "var(--shadow-xl)"
      }}>
        <h3 style={{ margin: "0 0 8px 0", textAlign: "center", fontSize: "1.4rem" }}>
          {isLogin ? "Welcome Back" : "Create Account"}
        </h3>
        <p style={{ color: "var(--text-muted)", fontSize: "13px", textAlign: "center", marginBottom: "20px" }}>
          {isLogin ? "Log in to manage your hotel reservations" : "Sign up for quick bookings and special rates"}
        </p>

        {successAlert && (
          <div style={{
            color: "#34d399",
            fontSize: "13px",
            textAlign: "center",
            backgroundColor: "rgba(16, 185, 129, 0.15)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            padding: "10px",
            borderRadius: "var(--radius-sm)",
            marginBottom: "16px",
            fontWeight: "600"
          }}>
            ✓ {successAlert}
          </div>
        )}

        {errorMsg && (
          <div style={{
            color: "var(--danger)",
            fontSize: "13px",
            textAlign: "center",
            backgroundColor: "rgba(239, 68, 68, 0.12)",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            padding: "10px",
            borderRadius: "var(--radius-sm)",
            marginBottom: "16px"
          }}>
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {!isLogin && (
            <div>
              <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>Full Name</label>
              <input
                type="text"
                placeholder="Rahul Sharma"
                required
                style={{
                  width: "100%",
                  padding: "11px 14px",
                  borderRadius: "var(--radius-sm)",
                  border: "1px solid var(--border-color)",
                  background: "var(--bg-input)",
                  color: "#fff",
                  boxSizing: "border-box"
                }}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
          )}

          <div>
            <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>Email Address</label>
            <input
              type="email"
              placeholder="rahul@example.com"
              required
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-color)",
                background: "var(--bg-input)",
                color: "#fff",
                boxSizing: "border-box"
              }}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          <div>
            <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>Password</label>
            <input
              type="password"
              placeholder="Minimum 6 characters"
              required
              style={{
                width: "100%",
                padding: "11px 14px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-color)",
                background: "var(--bg-input)",
                color: "#fff",
                boxSizing: "border-box"
              }}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "12px",
              borderRadius: "var(--radius-sm)",
              border: "none",
              background: "var(--primary)",
              color: "#fff",
              cursor: loading ? "not-allowed" : "pointer",
              fontWeight: "700",
              fontSize: "14px",
              marginTop: "8px",
              boxShadow: "0 2px 10px rgba(59, 130, 246, 0.4)"
            }}
          >
            {loading ? "Processing..." : isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <p style={{ textAlign: "center", fontSize: "13px", color: "var(--text-muted)", marginTop: "18px" }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setErrorMsg("");
            }}
            style={{ color: "var(--primary)", cursor: "pointer", fontWeight: "600", textDecoration: "underline" }}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>

        <div style={{ textAlign: "center", marginTop: "14px" }}>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: "var(--text-dim)", cursor: "pointer", fontSize: "13px" }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}