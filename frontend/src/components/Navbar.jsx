import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className="site-header"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 999,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 48px",
        backgroundColor: "rgba(10, 12, 18, 0.95)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        boxShadow: "0 4px 20px rgba(0, 0, 0, 0.4)",
      }}
    >
      {/* Brand Logo - Marriott style elegant typography */}
      <Link
        to="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          textDecoration: "none",
          color: "inherit",
        }}
      >
        <div
          style={{
            width: "38px",
            height: "38px",
            borderRadius: "8px",
            background: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "20px",
            boxShadow: "0 2px 10px rgba(217, 119, 6, 0.3)",
          }}
        >
          🏨
        </div>
        <div>
          <div
            style={{
              fontSize: "1.3rem",
              fontWeight: "900",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              lineHeight: 1,
              color: "#ffffff",
            }}
          >
            LUXE<span style={{ color: "#f59e0b" }}>STAY</span>
          </div>
          <span
            style={{
              fontSize: "9px",
              color: "var(--text-dim)",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              display: "block",
              marginTop: "2px",
              fontWeight: "700",
            }}
          >
            Hotels & Resorts
          </span>
        </div>
      </Link>

      {/* Center Nav Links - Clean & Uncluttered */}
      <nav className="site-header__nav" style={{ display: "flex", alignItems: "center", gap: "24px" }}>
        <Link
          to="/"
          style={{
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: isActive("/") ? "700" : "500",
            color: isActive("/") ? "#ffffff" : "var(--text-muted)",
            borderBottom: isActive("/") ? "2px solid #f59e0b" : "2px solid transparent",
            paddingBottom: "4px",
            transition: "all 0.2s ease",
          }}
        >
          Find & Book
        </Link>

        <Link
          to="/destinations"
          style={{
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: isActive("/destinations") ? "700" : "500",
            color: isActive("/destinations") ? "#ffffff" : "var(--text-muted)",
            borderBottom: isActive("/destinations") ? "2px solid #f59e0b" : "2px solid transparent",
            paddingBottom: "4px",
            transition: "all 0.2s ease",
          }}
        >
          Destinations
        </Link>

        <Link
          to="/offers"
          style={{
            textDecoration: "none",
            fontSize: "14px",
            fontWeight: isActive("/offers") ? "700" : "500",
            color: isActive("/offers") ? "#ffffff" : "var(--text-muted)",
            borderBottom: isActive("/offers") ? "2px solid #f59e0b" : "2px solid transparent",
            paddingBottom: "4px",
            transition: "all 0.2s ease",
          }}
        >
          Special Offers
        </Link>

        {isAuthenticated && user?.role === "admin" && (
          <Link
            to="/admin"
            style={{
              textDecoration: "none",
              padding: "6px 14px",
              borderRadius: "20px",
              fontSize: "13px",
              fontWeight: "700",
              backgroundColor: "rgba(245, 158, 11, 0.15)",
              color: "#fbbf24",
              border: "1px solid rgba(245, 158, 11, 0.4)",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <span>⚡</span> Admin Panel
          </Link>
        )}
      </nav>

      {/* Right Side: Trips / Sign In */}
      <div className="site-header__actions" style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {isAuthenticated ? (
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <Link
              to="/bookings"
              style={{
                textDecoration: "none",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                fontSize: "13px",
                fontWeight: "600",
                color: isActive("/bookings") ? "#f59e0b" : "var(--text-main)",
                padding: "6px 12px",
                borderRadius: "var(--radius-sm)",
                backgroundColor: isActive("/bookings") ? "rgba(245, 158, 11, 0.1)" : "transparent",
              }}
            >
              <span>🧳</span> My Trips
            </Link>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                padding: "6px 14px",
                borderRadius: "20px",
                border: "1px solid var(--border-color)",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  backgroundColor: user?.role === "admin" ? "#f59e0b" : "var(--success)",
                }}
              />
              <span style={{ fontSize: "13px", fontWeight: "600", color: "#fff" }}>
                {user?.name || user?.email?.split("@")[0]}
              </span>
            </div>

            <button
              onClick={handleLogout}
              style={{
                backgroundColor: "rgba(239, 68, 68, 0.1)",
                color: "var(--danger)",
                border: "1px solid rgba(239, 68, 68, 0.25)",
                padding: "6px 14px",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <Link
              to="/login"
              style={{
                textDecoration: "none",
                padding: "8px 20px",
                borderRadius: "24px",
                fontSize: "13px",
                fontWeight: "700",
                color: "#ffffff",
                backgroundColor: "#1e2330",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                transition: "all 0.2s ease",
              }}
            >
              Sign In or Join
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
