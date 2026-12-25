import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchAdminStats } from "../../services/api";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadStats = async () => {
    try {
      setLoading(true);
      const res = await fetchAdminStats();
      setData(res.data);
      setError(null);
    } catch (err) {
      setError("Failed to load dashboard metrics. Please check server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh" }}>
        <div style={{ textAlign: "center", color: "var(--text-muted)" }}>
          <div className="spinner" style={{ margin: "0 auto 16px" }} />
          <p>Loading analytics data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert-error" style={{ margin: "20px 0" }}>
        <p>{error}</p>
        <button
          onClick={loadStats}
          style={{
            marginTop: "10px",
            padding: "6px 14px",
            backgroundColor: "var(--primary)",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Retry
        </button>
      </div>
    );
  }

  const { metrics, recent_bookings = [], top_hotels = [] } = data || {};

  const statCards = [
    {
      title: "Total Revenue",
      value: `₹${(metrics?.total_revenue || 0).toLocaleString("en-IN")}`,
      subtitle: "From confirmed stays",
      icon: "💰",
      gradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.2) 0%, rgba(5, 150, 105, 0.05) 100%)",
      border: "rgba(16, 185, 129, 0.4)",
      color: "#34d399",
    },
    {
      title: "Total Bookings",
      value: metrics?.total_bookings || 0,
      subtitle: `${metrics?.confirmed_bookings || 0} active, ${metrics?.completed_bookings || 0} completed`,
      icon: "📑",
      gradient: "linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(37, 99, 235, 0.05) 100%)",
      border: "rgba(59, 130, 246, 0.4)",
      color: "#60a5fa",
    },
    {
      title: "Listed Hotels",
      value: metrics?.total_hotels || 0,
      subtitle: "Across prime destinations",
      icon: "🏨",
      gradient: "linear-gradient(135deg, rgba(139, 92, 246, 0.2) 0%, rgba(124, 58, 237, 0.05) 100%)",
      border: "rgba(139, 92, 246, 0.4)",
      color: "#a78bfa",
    },
    {
      title: "Total Registered Users",
      value: metrics?.total_users || 0,
      subtitle: "Customers & Admins",
      icon: "👥",
      gradient: "linear-gradient(135deg, rgba(245, 158, 11, 0.2) 0%, rgba(217, 119, 6, 0.05) 100%)",
      border: "rgba(245, 158, 11, 0.4)",
      color: "#fbbf24",
    },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "800", margin: "0 0 6px", letterSpacing: "-0.02em" }}>
            Admin Dashboard Overview
          </h1>
          <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "14px" }}>
            Real-time performance metrics and operations control.
          </p>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <Link
            to="/admin/hotels"
            style={{
              padding: "10px 18px",
              backgroundColor: "var(--primary)",
              color: "#fff",
              borderRadius: "var(--radius-sm)",
              textDecoration: "none",
              fontSize: "13px",
              fontWeight: "700",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              boxShadow: "0 2px 10px rgba(59, 130, 246, 0.4)",
            }}
          >
            <span>+</span> Add New Hotel
          </Link>
          <button
            onClick={loadStats}
            style={{
              padding: "10px 16px",
              backgroundColor: "var(--bg-card)",
              color: "var(--text-main)",
              border: "1px solid var(--border-color)",
              borderRadius: "var(--radius-sm)",
              cursor: "pointer",
              fontSize: "13px",
              fontWeight: "600",
            }}
          >
            ↻ Refresh
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "20px",
        }}
      >
        {statCards.map((c, i) => (
          <div
            key={i}
            style={{
              background: c.gradient,
              border: `1px solid ${c.border}`,
              borderRadius: "var(--radius-md)",
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backdropFilter: "blur(10px)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--text-muted)" }}>
                {c.title}
              </span>
              <span style={{ fontSize: "24px" }}>{c.icon}</span>
            </div>
            <div style={{ marginTop: "16px" }}>
              <div style={{ fontSize: "28px", fontWeight: "800", color: c.color, letterSpacing: "-0.03em" }}>
                {c.value}
              </div>
              <span style={{ fontSize: "12px", color: "var(--text-dim)", marginTop: "4px", display: "block" }}>
                {c.subtitle}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Status Breakdown Bar */}
      <div
        style={{
          backgroundColor: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-md)",
          padding: "24px",
        }}
      >
        <h3 style={{ margin: "0 0 16px", fontSize: "15px", fontWeight: "700" }}>
          Booking Status Distribution
        </h3>
        <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", marginBottom: "16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: "#3b82f6" }} />
            <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              Confirmed: <strong>{metrics?.confirmed_bookings || 0}</strong>
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: "#10b981" }} />
            <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              Completed: <strong>{metrics?.completed_bookings || 0}</strong>
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: "#ef4444" }} />
            <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              Cancelled: <strong>{metrics?.cancelled_bookings || 0}</strong>
            </span>
          </div>
        </div>

        {/* Progress bar visual */}
        <div
          style={{
            height: "10px",
            borderRadius: "5px",
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            display: "flex",
            overflow: "hidden",
          }}
        >
          {metrics?.total_bookings > 0 ? (
            <>
              <div
                style={{
                  width: `${(metrics.confirmed_bookings / metrics.total_bookings) * 100}%`,
                  backgroundColor: "#3b82f6",
                }}
                title={`Confirmed: ${metrics.confirmed_bookings}`}
              />
              <div
                style={{
                  width: `${(metrics.completed_bookings / metrics.total_bookings) * 100}%`,
                  backgroundColor: "#10b981",
                }}
                title={`Completed: ${metrics.completed_bookings}`}
              />
              <div
                style={{
                  width: `${(metrics.cancelled_bookings / metrics.total_bookings) * 100}%`,
                  backgroundColor: "#ef4444",
                }}
                title={`Cancelled: ${metrics.cancelled_bookings}`}
              />
            </>
          ) : (
            <div style={{ width: "100%", backgroundColor: "rgba(255, 255, 255, 0.1)" }} />
          )}
        </div>
      </div>

      {/* Two Columns: Recent Bookings & Top Hotels */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "24px" }}>
        {/* Recent Bookings Feed */}
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-md)",
            padding: "24px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
            <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "700" }}>
              Recent Bookings
            </h3>
            <Link
              to="/admin/bookings"
              style={{ fontSize: "12px", color: "var(--primary)", textDecoration: "none", fontWeight: "600" }}
            >
              View All →
            </Link>
          </div>

          {recent_bookings.length === 0 ? (
            <p style={{ color: "var(--text-dim)", fontSize: "13px", margin: "20px 0", textAlign: "center" }}>
              No bookings recorded yet.
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {recent_bookings.map((b) => (
                <div
                  key={b.id}
                  style={{
                    padding: "12px 14px",
                    backgroundColor: "rgba(255, 255, 255, 0.02)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-sm)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <h4 style={{ margin: "0 0 2px", fontSize: "13px", fontWeight: "700" }}>
                      {b.hotel_name}
                    </h4>
                    <span style={{ fontSize: "11px", color: "var(--text-dim)" }}>
                      Guest: {b.name} ({b.email})
                    </span>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "3px" }}>
                      📅 {b.check_in} to {b.check_out}
                    </div>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "14px", fontWeight: "700", color: "var(--text-main)" }}>
                      ₹{b.total_price.toLocaleString("en-IN")}
                    </div>
                    <span
                      style={{
                        display: "inline-block",
                        marginTop: "4px",
                        padding: "2px 8px",
                        borderRadius: "12px",
                        fontSize: "10px",
                        fontWeight: "800",
                        textTransform: "uppercase",
                        backgroundColor:
                          b.status === "confirmed"
                            ? "rgba(59, 130, 246, 0.2)"
                            : b.status === "completed"
                            ? "rgba(16, 185, 129, 0.2)"
                            : "rgba(239, 68, 68, 0.2)",
                        color:
                          b.status === "confirmed"
                            ? "#60a5fa"
                            : b.status === "completed"
                            ? "#34d399"
                            : "#f87171",
                      }}
                    >
                      {b.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Destination Hotels */}
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-md)",
            padding: "24px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
            <h3 style={{ margin: 0, fontSize: "16px", fontWeight: "700" }}>
              Most Popular Hotels
            </h3>
            <Link
              to="/admin/hotels"
              style={{ fontSize: "12px", color: "var(--primary)", textDecoration: "none", fontWeight: "600" }}
            >
              Manage Hotels →
            </Link>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {top_hotels.map((h, idx) => (
              <div
                key={h.id}
                style={{
                  padding: "12px 14px",
                  backgroundColor: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-sm)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "6px",
                      backgroundColor: idx === 0 ? "#f59e0b" : "rgba(255, 255, 255, 0.1)",
                      color: idx === 0 ? "#000" : "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "800",
                      fontSize: "12px",
                    }}
                  >
                    #{idx + 1}
                  </div>
                  <div>
                    <h4 style={{ margin: "0 0 2px", fontSize: "13px", fontWeight: "700" }}>
                      {h.name}
                    </h4>
                    <span style={{ fontSize: "11px", color: "var(--text-dim)" }}>
                      📍 {h.location} • ⭐ {h.rating}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: "#a78bfa" }}>
                    {h.bookings_count} Bookings
                  </div>
                  <span style={{ fontSize: "11px", color: "var(--text-dim)" }}>
                    ₹{h.price_per_night?.toLocaleString("en-IN")}/night
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
