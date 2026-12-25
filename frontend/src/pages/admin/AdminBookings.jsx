import React, { useState, useEffect } from "react";
import { fetchAdminBookings, updateAdminBookingStatus } from "../../services/api";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [msg, setMsg] = useState(null);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const res = await fetchAdminBookings({
        status: statusFilter === "all" ? undefined : statusFilter,
        search: search || undefined,
      });
      setBookings(res.data);
    } catch (err) {
      console.error("Failed to fetch bookings", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, [statusFilter, search]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      setUpdatingId(id);
      await updateAdminBookingStatus(id, newStatus);
      setMsg(`Booking #${id} status changed to ${newStatus}!`);
      loadBookings();
      setTimeout(() => setMsg(null), 3500);
    } catch (err) {
      alert("Failed to update booking status");
    } finally {
      setUpdatingId(null);
    }
  };

  const statusOptions = [
    { key: "all", label: "All Bookings" },
    { key: "confirmed", label: "Confirmed" },
    { key: "completed", label: "Completed" },
    { key: "cancelled", label: "Cancelled" },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "800", margin: "0 0 6px", letterSpacing: "-0.02em" }}>
            All Customer Bookings
          </h1>
          <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "14px" }}>
            Review, track, and manage reservations across all hotels.
          </p>
        </div>

        <button
          onClick={loadBookings}
          style={{
            padding: "8px 16px",
            backgroundColor: "var(--bg-card)",
            color: "var(--text-main)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-sm)",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          ↻ Refresh Bookings
        </button>
      </div>

      {/* Success Notification */}
      {msg && (
        <div
          style={{
            padding: "12px 18px",
            backgroundColor: "rgba(16, 185, 129, 0.15)",
            border: "1px solid rgba(16, 185, 129, 0.4)",
            borderRadius: "var(--radius-sm)",
            color: "#34d399",
            fontSize: "14px",
            fontWeight: "600",
          }}
        >
          ✓ {msg}
        </div>
      )}

      {/* Filters and Search Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "16px",
          flexWrap: "wrap",
          backgroundColor: "var(--bg-card)",
          padding: "16px 20px",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border-color)",
        }}
      >
        {/* Status Filter Tabs */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {statusOptions.map((tab) => {
            const active = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setStatusFilter(tab.key)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "var(--radius-sm)",
                  fontSize: "13px",
                  fontWeight: active ? "700" : "500",
                  cursor: "pointer",
                  backgroundColor: active ? "rgba(59, 130, 246, 0.2)" : "rgba(255, 255, 255, 0.04)",
                  color: active ? "var(--primary)" : "var(--text-muted)",
                  border: active ? "1px solid rgba(59, 130, 246, 0.4)" : "1px solid var(--border-color)",
                  transition: "all 0.15s ease",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div style={{ minWidth: "260px" }}>
          <input
            type="text"
            placeholder="🔍 Search guest, email or hotel..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid var(--border-color)",
              padding: "8px 14px",
              borderRadius: "var(--radius-sm)",
              color: "#fff",
              fontSize: "13px",
              boxSizing: "border-box",
            }}
          />
        </div>
      </div>

      {/* Bookings Table */}
      <div
        style={{
          backgroundColor: "var(--bg-card)",
          border: "1px solid var(--border-color)",
          borderRadius: "var(--radius-md)",
          overflow: "hidden",
        }}
      >
        {loading ? (
          <div style={{ padding: "40px", textAlign: "center", color: "var(--text-muted)" }}>
            <div className="spinner" style={{ margin: "0 auto 12px" }} />
            Loading bookings...
          </div>
        ) : bookings.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: "var(--text-muted)" }}>
            No bookings found for the selected filter.
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "14px" }}>
            <thead>
              <tr style={{ backgroundColor: "rgba(255, 255, 255, 0.03)", borderBottom: "1px solid var(--border-color)" }}>
                <th style={{ padding: "14px 18px", color: "var(--text-dim)", fontWeight: "600" }}>ID</th>
                <th style={{ padding: "14px 18px", color: "var(--text-dim)", fontWeight: "600" }}>Guest Info</th>
                <th style={{ padding: "14px 18px", color: "var(--text-dim)", fontWeight: "600" }}>Hotel & Room</th>
                <th style={{ padding: "14px 18px", color: "var(--text-dim)", fontWeight: "600" }}>Dates (Check-in/out)</th>
                <th style={{ padding: "14px 18px", color: "var(--text-dim)", fontWeight: "600" }}>Amount</th>
                <th style={{ padding: "14px 18px", color: "var(--text-dim)", fontWeight: "600" }}>Status</th>
                <th style={{ padding: "14px 18px", color: "var(--text-dim)", fontWeight: "600", textAlign: "right" }}>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr
                  key={b.id}
                  style={{
                    borderBottom: "1px solid var(--border-color)",
                    transition: "background-color 0.15s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <td style={{ padding: "14px 18px", fontWeight: "700", color: "var(--text-dim)" }}>
                    #{b.id}
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <div style={{ fontWeight: "700", color: "#fff" }}>{b.name}</div>
                    <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>{b.email}</span>
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <div style={{ fontWeight: "600", color: "var(--text-main)" }}>{b.hotel_name}</div>
                    <span style={{ fontSize: "12px", color: "#a78bfa" }}>{b.room_type || "Standard Room"}</span>
                  </td>
                  <td style={{ padding: "14px 18px", color: "var(--text-muted)", fontSize: "13px" }}>
                    <div>📅 {b.check_in}</div>
                    <div style={{ color: "var(--text-dim)", fontSize: "11px" }}>to {b.check_out}</div>
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <div style={{ fontWeight: "800", color: "#34d399", fontSize: "15px" }}>
                      ₹{b.total_price?.toLocaleString("en-IN")}
                    </div>
                    <div style={{ fontSize: "11px", color: "#60a5fa", marginTop: "2px" }}>
                      {b.payment_method || "Credit Card"}
                    </div>
                    {b.transaction_id && (
                      <span style={{ fontSize: "10px", color: "var(--text-dim)", fontFamily: "monospace" }}>
                        {b.transaction_id}
                      </span>
                    )}
                  </td>
                  <td style={{ padding: "14px 18px" }}>
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: "12px",
                        fontSize: "11px",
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
                  </td>
                  <td style={{ padding: "14px 18px", textAlign: "right" }}>
                    <select
                      value={b.status}
                      disabled={updatingId === b.id}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                      style={{
                        padding: "6px 10px",
                        backgroundColor: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid var(--border-color)",
                        color: "#fff",
                        borderRadius: "var(--radius-sm)",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      <option value="confirmed" style={{ backgroundColor: "#1e293b", color: "#60a5fa" }}>
                        Confirmed
                      </option>
                      <option value="completed" style={{ backgroundColor: "#1e293b", color: "#34d399" }}>
                        Completed
                      </option>
                      <option value="cancelled" style={{ backgroundColor: "#1e293b", color: "#f87171" }}>
                        Cancelled
                      </option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
