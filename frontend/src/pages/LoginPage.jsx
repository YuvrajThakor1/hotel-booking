import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {
  const location = useLocation();
  const [email, setEmail] = useState(() => location.state?.registeredEmail || "");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successAlert, setSuccessAlert] = useState(() => location.state?.successMsg || "");
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const redirectPath = location.state?.from?.pathname || "/";

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessAlert("");

    const res = await login({ email, password });
    if (res.success) {
      navigate(redirectPath, { replace: true });
    } else {
      setErrorMsg(res.error || "Invalid email or password");
    }
  };

  return (
    <div
      style={{
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px 20px",
        background: "radial-gradient(ellipse at top, #1e293b 0%, var(--bg-dark) 70%)",
      }}
    >
      <div
        style={{
          backgroundColor: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-lg)",
          padding: "40px 36px",
          width: "100%",
          maxWidth: "440px",
          boxShadow: "var(--shadow-xl)",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "26px",
              marginBottom: "16px",
              boxShadow: "0 4px 15px rgba(59, 130, 246, 0.4)",
            }}
          >
            🏨
          </div>
          <h2 style={{ fontSize: "1.75rem", marginBottom: "8px", fontWeight: "800" }}>
            Welcome Back
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "14px" }}>
            Log in to manage your hotel stays and reservations
          </p>
        </div>

        {/* Success Alert from Registration */}
        {successAlert && (
          <div
            style={{
              backgroundColor: "rgba(16, 185, 129, 0.15)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              color: "#34d399",
              padding: "12px 16px",
              borderRadius: "var(--radius-sm)",
              fontSize: "13px",
              marginBottom: "20px",
              textAlign: "center",
              fontWeight: "600",
            }}
          >
            ✓ {successAlert}
          </div>
        )}

        {/* Error Alert */}
        {errorMsg && (
          <div
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.12)",
              border: "1px solid rgba(239, 68, 68, 0.3)",
              color: "var(--danger)",
              padding: "12px 16px",
              borderRadius: "var(--radius-sm)",
              fontSize: "13px",
              marginBottom: "20px",
              textAlign: "center",
            }}
          >
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div>
            <label
              style={{
                display: "block",
                fontSize: "13px",
                fontWeight: "600",
                color: "var(--text-muted)",
                marginBottom: "6px",
              }}
            >
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="rahul@example.com"
              required
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-color)",
                backgroundColor: "var(--bg-input)",
                color: "var(--text-main)",
                fontSize: "14px",
              }}
            />
          </div>

          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <label
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "var(--text-muted)",
                }}
              >
                Password
              </label>
              <span style={{ fontSize: "12px", color: "var(--primary)", cursor: "pointer" }}>
                Forgot?
              </span>
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-color)",
                backgroundColor: "var(--bg-input)",
                color: "var(--text-main)",
                fontSize: "14px",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "13px",
              backgroundColor: "var(--primary)",
              color: "#fff",
              border: "none",
              borderRadius: "var(--radius-sm)",
              fontSize: "15px",
              fontWeight: "700",
              cursor: loading ? "not-allowed" : "pointer",
              marginTop: "8px",
              boxShadow: "0 4px 14px rgba(59, 130, 246, 0.4)",
              transition: "all 0.2s ease",
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        {/* Demo Credentials Box */}
        <div
          style={{
            marginTop: "20px",
            padding: "12px 16px",
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px dashed var(--border-color)",
            borderRadius: "var(--radius-sm)",
            fontSize: "12px",
          }}
        >
          <p style={{ fontWeight: "700", marginBottom: "8px", color: "var(--text-main)" }}>
            🔑 Demo Login Credentials:
          </p>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              onClick={() => {
                setEmail("admin@luxestay.com");
                setPassword("admin123");
              }}
              style={{
                flex: 1,
                padding: "6px 8px",
                background: "rgba(59, 130, 246, 0.15)",
                color: "#60a5fa",
                border: "1px solid rgba(59, 130, 246, 0.3)",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "11px",
                fontWeight: "600",
              }}
            >
              Fill Admin
            </button>
            <button
              type="button"
              onClick={() => {
                setEmail("customer@luxestay.com");
                setPassword("password123");
              }}
              style={{
                flex: 1,
                padding: "6px 8px",
                background: "rgba(16, 185, 129, 0.15)",
                color: "#34d399",
                border: "1px solid rgba(16, 185, 129, 0.3)",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "11px",
                fontWeight: "600",
              }}
            >
              Fill Customer
            </button>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: "20px", textAlign: "center", fontSize: "14px", color: "var(--text-muted)" }}>
          Don't have an account?{" "}
          <Link
            to="/register"
            style={{
              color: "var(--primary)",
              fontWeight: "600",
              textDecoration: "none",
            }}
          >
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
