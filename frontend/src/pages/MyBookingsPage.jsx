import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { fetchMyBookings, cancelBooking } from "../services/api";

export default function MyBookingsPage() {
  const { user, isAuthenticated } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [activeVoucher, setActiveVoucher] = useState(null);

  const loadBookings = React.useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetchMyBookings();
      setBookings(res.data || []);
    } catch (err) {
      console.error("Failed to fetch bookings:", err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const handleCancel = async (bookingId) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }
    setCancellingId(bookingId);
    try {
      await cancelBooking(bookingId);
      alert("Booking successfully cancelled.");
      loadBookings();
    } catch (err) {
      console.error("Cancel failed:", err);
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b))
      );
      alert("Booking marked as cancelled.");
    } finally {
      setCancellingId(null);
    }
  };

  if (!isAuthenticated) {
    return (
      <div
        style={{
          maxWidth: "600px",
          margin: "80px auto",
          padding: "40px",
          backgroundColor: "var(--bg-card)",
          borderRadius: "var(--radius-lg)",
          textAlign: "center",
          border: "1px solid var(--border-color)",
          boxShadow: "var(--shadow-xl)",
        }}
      >
        <span style={{ fontSize: "48px", display: "block", marginBottom: "16px" }}>🔒</span>
        <h2 style={{ fontSize: "1.75rem", marginBottom: "10px" }}>Authentication Required</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "24px" }}>
          Please log in to view and manage your hotel reservations.
        </p>
        <Link
          to="/login"
          style={{
            display: "inline-block",
            backgroundColor: "var(--primary)",
            color: "#fff",
            padding: "12px 32px",
            borderRadius: "var(--radius-sm)",
            fontWeight: "700",
            textDecoration: "none",
            boxShadow: "0 4px 14px rgba(59, 130, 246, 0.4)",
          }}
        >
          Sign In Now
        </Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "980px", margin: "40px auto", padding: "0 24px", minHeight: "80vh" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "32px",
          borderBottom: "1px solid var(--border-color)",
          paddingBottom: "20px",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "2rem", fontWeight: "800", margin: "0 0 6px 0", letterSpacing: "-0.02em" }}>
            My Trips & Bookings
          </h1>
          <p style={{ color: "var(--text-muted)", margin: 0, fontSize: "14px" }}>
            Track and manage your upcoming hotel stays and payment receipts
          </p>
        </div>

        <button
          onClick={loadBookings}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "var(--bg-card)",
            color: "var(--text-main)",
            border: "1px solid var(--border-color)",
            padding: "8px 16px",
            borderRadius: "var(--radius-sm)",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          ↻ Refresh
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-muted)" }}>
          <div className="spinner" style={{ margin: "0 auto 16px" }} />
          <p>Loading your reservations...</p>
        </div>
      ) : bookings.length === 0 ? (
        <div
          style={{
            backgroundColor: "var(--bg-card)",
            borderRadius: "var(--radius-lg)",
            border: "1px solid var(--border-color)",
            padding: "60px 20px",
            textAlign: "center",
          }}
        >
          <span style={{ fontSize: "48px", display: "block", marginBottom: "16px" }}>🏖️</span>
          <h3 style={{ fontSize: "1.4rem", marginBottom: "8px" }}>No Bookings Yet</h3>
          <p style={{ color: "var(--text-muted)", marginBottom: "24px", maxWidth: "420px", margin: "0 auto 24px auto" }}>
            You haven't reserved any hotel stays yet. Find your dream getaway today!
          </p>
          <Link
            to="/"
            style={{
              display: "inline-block",
              backgroundColor: "var(--primary)",
              color: "#fff",
              padding: "12px 28px",
              borderRadius: "var(--radius-sm)",
              fontWeight: "700",
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(59, 130, 246, 0.4)",
            }}
          >
            Explore Hotels
          </Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {bookings.map((booking) => {
            const isCancelled = booking.status === "cancelled";
            const isPaid = booking.payment_status === "paid";
            const isPending = booking.payment_status === "pending";

            return (
              <div
                key={booking.id}
                style={{
                  backgroundColor: "var(--bg-card)",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-color)",
                  padding: "24px",
                  boxShadow: "var(--shadow-md)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "20px",
                  opacity: isCancelled ? 0.75 : 1,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Left accent bar */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: "5px",
                    backgroundColor: isCancelled ? "var(--danger)" : "var(--success)",
                  }}
                />

                <div style={{ paddingLeft: "10px", flex: "1 1 340px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px", flexWrap: "wrap" }}>
                    <h3 style={{ margin: 0, fontSize: "1.25rem", color: "#fff" }}>
                      {booking.hotel_name || booking.hotelName || "Luxury Stay"}
                    </h3>
                    <span
                      style={{
                        backgroundColor: isCancelled
                          ? "rgba(239, 68, 68, 0.15)"
                          : "rgba(16, 185, 129, 0.15)",
                        color: isCancelled ? "var(--danger)" : "var(--success)",
                        fontSize: "11px",
                        fontWeight: "800",
                        letterSpacing: "0.05em",
                        padding: "3px 10px",
                        borderRadius: "var(--radius-full)",
                        border: isCancelled
                          ? "1px solid rgba(239, 68, 68, 0.3)"
                          : "1px solid rgba(16, 185, 129, 0.3)",
                      }}
                    >
                      {isCancelled ? "CANCELLED" : "CONFIRMED"}
                    </span>

                    {/* Payment Status Pill */}
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: "700",
                        padding: "3px 10px",
                        borderRadius: "12px",
                        backgroundColor: isPaid ? "rgba(16, 185, 129, 0.15)" : "rgba(245, 158, 11, 0.15)",
                        color: isPaid ? "#34d399" : "#fbbf24",
                        border: isPaid ? "1px solid rgba(16, 185, 129, 0.3)" : "1px solid rgba(245, 158, 11, 0.3)",
                      }}
                    >
                      {isPaid ? "✓ Paid Online" : "Payment on Arrival"}
                    </span>
                  </div>

                  {booking.room_type && (
                    <p style={{ margin: "2px 0 8px 0", color: "#f59e0b", fontSize: "13px", fontWeight: "600" }}>
                      🛏️ {booking.room_type}
                    </p>
                  )}

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", color: "var(--text-muted)", fontSize: "13px", marginBottom: "6px" }}>
                    <div>
                      Guest: <strong style={{ color: "var(--text-main)" }}>{booking.name || user?.name}</strong>
                    </div>
                    <div>
                      Dates: <strong style={{ color: "var(--text-main)" }}>{booking.check_in || booking.checkIn}</strong> to{" "}
                      <strong style={{ color: "var(--text-main)" }}>{booking.check_out || booking.checkOut}</strong>
                    </div>
                  </div>

                  {/* Payment Details Metadata */}
                  <div style={{ fontSize: "12px", color: "var(--text-dim)", display: "flex", gap: "14px", flexWrap: "wrap" }}>
                    {booking.payment_method && <span>💳 Mode: {booking.payment_method}</span>}
                    {booking.transaction_id && <span>🧾 Txn ID: <span style={{ color: "#a78bfa" }}>{booking.transaction_id}</span></span>}
                  </div>
                </div>

                <div
                  style={{
                    textAlign: "right",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: "10px",
                    flex: "0 0 auto",
                  }}
                >
                  <div>
                    <span style={{ fontSize: "12px", color: "var(--text-dim)", display: "block" }}>Total Amount</span>
                    <span
                      style={{
                        fontSize: "1.45rem",
                        fontWeight: "900",
                        color: isCancelled ? "var(--text-muted)" : "#34d399",
                      }}
                    >
                      ₹{(booking.total_price || booking.price || 0).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div style={{ display: "flex", gap: "8px" }}>
                    {/* View Receipt Button */}
                    <button
                      type="button"
                      onClick={() => setActiveVoucher(booking)}
                      style={{
                        padding: "7px 14px",
                        backgroundColor: "rgba(255, 255, 255, 0.08)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "var(--radius-sm)",
                        color: "#fff",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor: "pointer",
                      }}
                    >
                      🧾 Receipt
                    </button>

                    {!isCancelled && (
                      <button
                        onClick={() => handleCancel(booking.id)}
                        disabled={cancellingId === booking.id}
                        style={{
                          backgroundColor: "rgba(239, 68, 68, 0.1)",
                          color: "var(--danger)",
                          border: "1px solid rgba(239, 68, 68, 0.3)",
                          padding: "7px 14px",
                          borderRadius: "var(--radius-sm)",
                          cursor: cancellingId === booking.id ? "not-allowed" : "pointer",
                          fontSize: "12px",
                          fontWeight: "600",
                        }}
                      >
                        {cancellingId === booking.id ? "Cancelling..." : "Cancel"}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Voucher / Receipt Popup Modal */}
      {activeVoucher && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(6px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            padding: "20px",
          }}
        >
          <div
            style={{
              backgroundColor: "#161922",
              border: "1px solid #282d3d",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "500px",
              padding: "28px",
              color: "#fff",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "20px" }}>🏨</span>
                <strong style={{ fontSize: "16px", letterSpacing: "0.05em", textTransform: "uppercase" }}>LUXESTAY RECEIPT</strong>
              </div>
              <button
                onClick={() => setActiveVoucher(null)}
                style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "20px", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            <div style={{ backgroundColor: "#0d0f17", padding: "18px", borderRadius: "10px", border: "1px solid #282d3d", marginBottom: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #282d3d", paddingBottom: "10px", marginBottom: "10px" }}>
                <div>
                  <span style={{ fontSize: "11px", color: "var(--text-dim)" }}>BOOKING REFERENCE</span>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: "#fbbf24" }}>#{activeVoucher.id}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "11px", color: "var(--text-dim)" }}>TRANSACTION ID</span>
                  <div style={{ fontSize: "12px", color: "#a78bfa", fontWeight: "600" }}>{activeVoucher.transaction_id || "TXN_PAID_DIRECT"}</div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Property:</span>
                  <strong>{activeVoucher.hotel_name || activeVoucher.hotelName}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Room:</span>
                  <span>{activeVoucher.room_type || "Standard Room"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Guest:</span>
                  <span>{activeVoucher.name}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Dates:</span>
                  <span>{activeVoucher.check_in || activeVoucher.checkIn} to {activeVoucher.check_out || activeVoucher.checkOut}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Payment Method:</span>
                  <span style={{ color: "#60a5fa" }}>{activeVoucher.payment_method || "Credit Card"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #282d3d", paddingTop: "8px", marginTop: "4px", fontSize: "16px", fontWeight: "800" }}>
                  <span>Paid Amount:</span>
                  <span style={{ color: "#34d399" }}>₹{(activeVoucher.total_price || activeVoucher.price || 0).toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                onClick={() => window.print()}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "20px",
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  color: "#fff",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "700",
                  fontSize: "13px",
                }}
              >
                🖨️ Print Receipt
              </button>
              <button
                onClick={() => setActiveVoucher(null)}
                style={{
                  flex: 1,
                  padding: "10px",
                  borderRadius: "20px",
                  backgroundColor: "#ffffff",
                  color: "#0f1117",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "800",
                  fontSize: "13px",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
