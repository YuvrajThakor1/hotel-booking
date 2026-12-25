import React from "react";
import { NavLink, Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    { path: "/admin", label: "Overview", icon: "📊", end: true },
    { path: "/admin/hotels", label: "Hotels Management", icon: "🏨", end: false },
    { path: "/admin/bookings", label: "All Bookings", icon: "📅", end: false },
    { path: "/admin/users", label: "Users & Roles", icon: "👥", end: false },
  ];

  return (
    <div
      style={{
        display: "flex",
        minHeight: "calc(100vh - 72px)",
        backgroundColor: "var(--bg-dark)",
        color: "var(--text-main)",
      }}
    >
      {/* Admin Sidebar */}
      <aside
        style={{
          width: "260px",
          backgroundColor: "rgba(15, 17, 23, 0.98)",
          borderRight: "1px solid var(--border-color)",
          display: "flex",
          flexDirection: "column",
          padding: "24px 16px",
          flexShrink: 0,
        }}
      >
        <div style={{ padding: "0 12px 20px", borderBottom: "1px solid var(--border-color)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "16px",
              }}
            >
              ⚡
            </div>
            <div>
              <h2 style={{ fontSize: "15px", fontWeight: "700", margin: 0, color: "#fff" }}>
                Admin Portal
              </h2>
              <span style={{ fontSize: "11px", color: "#a78bfa", fontWeight: "600" }}>
                LuxeStay Control Center
              </span>
            </div>
          </div>
        </div>

        {/* Navigation links */}
        <nav style={{ display: "flex", flexDirection: "column", gap: "6px", marginTop: "20px", flex: 1 }}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              style={({ isActive }) => ({
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "10px 14px",
                borderRadius: "var(--radius-sm)",
                textDecoration: "none",
                fontSize: "14px",
                fontWeight: isActive ? "700" : "500",
                color: isActive ? "#ffffff" : "var(--text-muted)",
                backgroundColor: isActive ? "rgba(139, 92, 246, 0.2)" : "transparent",
                border: isActive ? "1px solid rgba(139, 92, 246, 0.4)" : "1px solid transparent",
                transition: "all 0.2s ease",
              })}
            >
              <span style={{ fontSize: "16px" }}>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Admin user footer inside sidebar */}
        <div
          style={{
            borderTop: "1px solid var(--border-color)",
            paddingTop: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <div
            style={{
              padding: "10px 12px",
              backgroundColor: "var(--bg-card)",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--border-color)",
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "50%",
                backgroundColor: "#8b5cf6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "700",
                fontSize: "13px",
                color: "#fff",
              }}
            >
              A
            </div>
            <div style={{ overflow: "hidden" }}>
              <p
                style={{
                  margin: 0,
                  fontSize: "12px",
                  fontWeight: "600",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {user?.name || "Admin"}
              </p>
              <span style={{ fontSize: "10px", color: "var(--text-dim)" }}>
                {user?.email || "admin@luxestay.com"}
              </span>
            </div>
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <Link
              to="/"
              style={{
                flex: 1,
                textAlign: "center",
                textDecoration: "none",
                fontSize: "12px",
                fontWeight: "600",
                padding: "8px 10px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                color: "var(--text-muted)",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-color)",
              }}
            >
              ← Web Store
            </Link>
            <button
              onClick={handleLogout}
              style={{
                fontSize: "12px",
                fontWeight: "600",
                padding: "8px 12px",
                backgroundColor: "rgba(239, 68, 68, 0.1)",
                color: "var(--danger)",
                border: "1px solid rgba(239, 68, 68, 0.2)",
                borderRadius: "var(--radius-sm)",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content View */}
      <main
        style={{
          flex: 1,
          padding: "32px 40px",
          overflowY: "auto",
          maxWidth: "1400px",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}
