import React, { useState } from "react";
import { Link } from "react-router-dom";

const OFFERS = [
  {
    id: "off-1",
    title: "New Member Welcome Privilege",
    discount: "25% OFF",
    code: "WELCOME25",
    description: "Get 25% instant discount on your first luxury hotel booking across all properties.",
    validity: "Valid until Dec 31, 2026",
    minBooking: "No minimum booking amount",
    badge: "Most Popular",
    color: "#f59e0b",
  },
  {
    id: "off-2",
    title: "Presidential Villa Getaway",
    discount: "FLAT ₹5,000 OFF",
    code: "LUXE5000",
    description: "Save flat ₹5,000 on luxury beachfront villas and heritage suites for stays of 2+ nights.",
    validity: "Valid for bookings above ₹15,000",
    minBooking: "Minimum 2 Nights stay",
    badge: "Exclusive",
    color: "#3b82f6",
  },
  {
    id: "off-3",
    title: "Complimentary Spa & Gourmet Dining",
    discount: "FREE SPA VOUCHER",
    code: "SPALUXE",
    description: "Receive complimentary 60-min signature couple spa voucher & daily gourmet breakfast buffet.",
    validity: "Valid on all 5-Star Resort properties",
    minBooking: "Applicable on Suite bookings",
    badge: "Wellness",
    color: "#10b981",
  },
  {
    id: "off-4",
    title: "Extended Stay Workation Escape",
    discount: "30% OFF",
    code: "LONGSTAY30",
    description: "Planning a week-long peaceful retreat? Enjoy 30% off with high-speed WiFi and airport shuttle.",
    validity: "Valid for stays of 5 nights or more",
    minBooking: "5+ Nights required",
    badge: "Long Stay",
    color: "#8b5cf6",
  },
];

export default function OffersPage() {
  const [copiedCode, setCopiedCode] = useState(null);

  const handleCopy = (code) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 3000);
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--bg-dark)", color: "#fff", paddingBottom: "80px" }}>
      {/* Banner */}
      <section
        style={{
          padding: "60px 48px 50px",
          textAlign: "center",
          background: "radial-gradient(ellipse at top, #1e293b 0%, var(--bg-dark) 80%)",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <div style={{ maxWidth: "800px", margin: "0 auto" }}>
          <span style={{ fontSize: "11px", fontWeight: "900", letterSpacing: "0.14em", color: "#f59e0b", textTransform: "uppercase" }}>
            Exclusive Member Privileges
          </span>
          <h1 style={{ fontSize: "2.6rem", fontWeight: "900", margin: "10px 0 16px", letterSpacing: "-0.02em" }}>
            Special Deals & Luxury Offers
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "15px", lineHeight: 1.6 }}>
            Unlock handpicked promotions, promo codes, and complimentary amenities for your next unforgettable getaway.
          </p>
        </div>
      </section>

      {/* Offers Grid */}
      <section style={{ maxWidth: "1280px", margin: "40px auto 0", padding: "0 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))",
            gap: "24px",
          }}
        >
          {OFFERS.map((off) => (
            <div
              key={off.id}
              style={{
                backgroundColor: "#161922",
                border: "1px solid #282d3d",
                borderRadius: "16px",
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Top glow accent */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "4px",
                  backgroundColor: off.color,
                }}
              />

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "800",
                      textTransform: "uppercase",
                      padding: "4px 10px",
                      borderRadius: "12px",
                      backgroundColor: "rgba(255, 255, 255, 0.08)",
                      color: off.color,
                    }}
                  >
                    {off.badge}
                  </span>
                  <span style={{ fontSize: "12px", color: "var(--text-dim)" }}>{off.validity}</span>
                </div>

                <div style={{ fontSize: "2rem", fontWeight: "900", color: "#ffffff", marginBottom: "4px" }}>
                  {off.discount}
                </div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: "800", margin: "0 0 10px", color: off.color }}>
                  {off.title}
                </h3>
                <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.5, margin: "0 0 20px" }}>
                  {off.description}
                </p>
              </div>

              <div>
                {/* Promo Code Box */}
                <div
                  style={{
                    backgroundColor: "rgba(0, 0, 0, 0.4)",
                    border: "1px dashed rgba(255, 255, 255, 0.2)",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "16px",
                  }}
                >
                  <div>
                    <span style={{ fontSize: "10px", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                      Coupon Code
                    </span>
                    <strong style={{ fontSize: "16px", letterSpacing: "0.08em", color: "#fbbf24" }}>
                      {off.code}
                    </strong>
                  </div>

                  <button
                    onClick={() => handleCopy(off.code)}
                    style={{
                      padding: "6px 14px",
                      backgroundColor: copiedCode === off.code ? "#10b981" : "rgba(255, 255, 255, 0.1)",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      fontSize: "12px",
                      fontWeight: "700",
                      cursor: "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {copiedCode === off.code ? "✓ Copied!" : "Copy Code"}
                  </button>
                </div>

                <Link
                  to="/"
                  style={{
                    display: "block",
                    textAlign: "center",
                    textDecoration: "none",
                    backgroundColor: "#ffffff",
                    color: "#0f1117",
                    padding: "11px",
                    borderRadius: "24px",
                    fontSize: "13px",
                    fontWeight: "800",
                    boxShadow: "0 2px 10px rgba(255, 255, 255, 0.15)",
                  }}
                >
                  Redeem & Browse Stays →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
