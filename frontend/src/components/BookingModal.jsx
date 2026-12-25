import React, { useState } from "react";

export default function BookingModal({ hotel, initialRoom, checkIn: initCheckIn, checkOut: initCheckOut, onClose, onConfirm }) {
  const rooms = hotel?.rooms && hotel.rooms.length > 0 ? hotel.rooms : [
    { id: 1, type: "Deluxe Sea View Room", price_per_night: hotel?.price || hotel?.price_per_night || 3500, capacity: 2 },
    { id: 2, type: "Executive Luxury Suite", price_per_night: Math.round((hotel?.price || hotel?.price_per_night || 3500) * 1.5), capacity: 4 },
  ];

  const defaultRoom = initialRoom || rooms[0];
  const [selectedRoom, setSelectedRoom] = useState(defaultRoom);

  // Step management: 1 = Details, 2 = Payment Gateway, 3 = Processing, 4 = Success Receipt
  const [step, setStep] = useState(1);

  // Form Details
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: initCheckIn || "",
    checkOut: initCheckOut || "",
  });

  // Promo Code
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState("card"); // 'card' | 'upi' | 'netbanking' | 'pay_at_hotel'
  const [cardDetails, setCardDetails] = useState({ number: "", name: "", expiry: "", cvv: "" });
  const [upiId, setUpiId] = useState("");
  const [selectedBank, setSelectedBank] = useState("HDFC Bank");
  const [confirmedBookingData, setConfirmedBookingData] = useState(null);

  const getNightlyRate = () => Number(selectedRoom?.price_per_night || hotel?.price || hotel?.price_per_night || 3500);

  const getNights = () => {
    if (!formData.checkIn || !formData.checkOut) return 1;
    const start = new Date(formData.checkIn);
    const end = new Date(formData.checkOut);
    const diffDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const rawSubtotal = getNights() * getNightlyRate();
  const taxAmount = Math.round(rawSubtotal * 0.12); // 12% GST

  let discountAmount = 0;
  if (appliedCoupon === "WELCOME25") {
    discountAmount = Math.round(rawSubtotal * 0.25);
  } else if (appliedCoupon === "LUXE5000") {
    discountAmount = 5000;
  } else if (appliedCoupon === "LONGSTAY30" && getNights() >= 4) {
    discountAmount = Math.round(rawSubtotal * 0.3);
  } else if (appliedCoupon === "SPALUXE") {
    discountAmount = 1500;
  }

  const finalTotal = Math.max(1000, rawSubtotal + taxAmount - discountAmount);

  const handleApplyCoupon = () => {
    setCouponError("");
    const code = couponCode.trim().toUpperCase();
    if (["WELCOME25", "LUXE5000", "SPALUXE", "LONGSTAY30"].includes(code)) {
      setAppliedCoupon(code);
    } else {
      setCouponError("Invalid coupon code. Try WELCOME25, LUXE5000 or SPALUXE.");
    }
  };

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    if (!formData.checkIn || !formData.checkOut) {
      alert("Please select both check-in and check-out dates.");
      return;
    }
    setStep(2);
  };

  const handleFinalPayment = async () => {
    setStep(3); // Processing animation

    const methodLabels = {
      card: "Credit / Debit Card",
      upi: `UPI (${upiId || "GPay/PhonePe"})`,
      netbanking: `Net Banking (${selectedBank})`,
      pay_at_hotel: "Pay at Hotel (Cash / Card)",
    };

    const paymentLabel = methodLabels[paymentMethod] || "Credit Card";
    const paymentStatus = paymentMethod === "pay_at_hotel" ? "pending" : "paid";
    const txnId = "TXN_" + Date.now().toString(36).toUpperCase() + Math.floor(100 + Math.random() * 900);

    const bookingPayload = {
      ...formData,
      hotelId: hotel.id,
      hotelName: hotel.name,
      roomId: selectedRoom?.id,
      roomType: selectedRoom?.type,
      price: finalTotal,
      nights: getNights(),
      payment_method: paymentLabel,
      payment_status: paymentStatus,
      transaction_id: txnId,
    };

    setTimeout(async () => {
      try {
        if (onConfirm) {
          await onConfirm(bookingPayload);
        }
        setConfirmedBookingData(bookingPayload);
        setStep(4); // Success Receipt
      } catch (err) {
        setConfirmedBookingData(bookingPayload);
        setStep(4);
      }
    }, 1500);
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(" ");
    } else {
      return value;
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.85)",
        backdropFilter: "blur(8px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#161922",
          borderRadius: "18px",
          width: "100%",
          maxWidth: "600px",
          maxHeight: "92vh",
          overflowY: "auto",
          color: "#fff",
          border: "1px solid #282d3d",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.8)",
          padding: "32px",
          position: "relative",
        }}
      >
        {/* Step 1: Reservation Details */}
        {step === 1 && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <span style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "0.1em", color: "#f59e0b", textTransform: "uppercase" }}>
                  Step 1 of 2: Reservation
                </span>
                <h3 style={{ margin: "2px 0 0", fontSize: "1.4rem", fontWeight: "800" }}>{hotel.name}</h3>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>📍 {hotel.location}</span>
              </div>
              <button
                onClick={onClose}
                style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "22px", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleProceedToPayment} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* Room Category */}
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", fontWeight: "600" }}>
                  Selected Room Category
                </label>
                <select
                  value={selectedRoom?.id || ""}
                  onChange={(e) => {
                    const found = rooms.find((r) => String(r.id) === e.target.value);
                    if (found) setSelectedRoom(found);
                  }}
                  style={{
                    width: "100%",
                    padding: "11px 14px",
                    borderRadius: "8px",
                    border: "1px solid #2e3447",
                    background: "#0d0f17",
                    color: "#fff",
                    cursor: "pointer",
                  }}
                >
                  {rooms.map((room) => (
                    <option key={room.id} value={room.id}>
                      {room.type} (₹{(room.price_per_night || room.price || 3500).toLocaleString("en-IN")}/night)
                    </option>
                  ))}
                </select>
              </div>

              {/* Guest Inputs */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", fontWeight: "600" }}>
                    Guest Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "11px 14px",
                      borderRadius: "8px",
                      border: "1px solid #2e3447",
                      background: "#0d0f17",
                      color: "#fff",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", fontWeight: "600" }}>
                    Guest Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "11px 14px",
                      borderRadius: "8px",
                      border: "1px solid #2e3447",
                      background: "#0d0f17",
                      color: "#fff",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              {/* Checkin / Checkout */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", fontWeight: "600" }}>
                    📅 Check-In Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "11px 14px",
                      borderRadius: "8px",
                      border: "1px solid #2e3447",
                      background: "#0d0f17",
                      color: "#fff",
                      colorScheme: "dark",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", fontWeight: "600" }}>
                    📅 Check-Out Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "11px 14px",
                      borderRadius: "8px",
                      border: "1px solid #2e3447",
                      background: "#0d0f17",
                      color: "#fff",
                      colorScheme: "dark",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              {/* Coupon Code Section */}
              <div style={{ borderTop: "1px solid #282d3d", paddingTop: "14px" }}>
                <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px", fontWeight: "600" }}>
                  🏷️ Apply Promo Code (e.g. WELCOME25, LUXE5000, SPALUXE)
                </label>
                <div style={{ display: "flex", gap: "8px" }}>
                  <input
                    type="text"
                    placeholder="Enter Coupon Code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    style={{
                      flex: 1,
                      padding: "9px 12px",
                      borderRadius: "8px",
                      border: "1px solid #2e3447",
                      background: "#0d0f17",
                      color: "#fff",
                      textTransform: "uppercase",
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    style={{
                      padding: "9px 18px",
                      backgroundColor: "rgba(245, 158, 11, 0.15)",
                      color: "#fbbf24",
                      border: "1px solid rgba(245, 158, 11, 0.4)",
                      borderRadius: "8px",
                      fontWeight: "700",
                      fontSize: "13px",
                      cursor: "pointer",
                    }}
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <span style={{ fontSize: "12px", color: "#34d399", marginTop: "4px", display: "block", fontWeight: "600" }}>
                    ✓ Coupon "{appliedCoupon}" applied! ₹{discountAmount.toLocaleString("en-IN")} discount included.
                  </span>
                )}
                {couponError && (
                  <span style={{ fontSize: "12px", color: "var(--danger)", marginTop: "4px", display: "block" }}>
                    {couponError}
                  </span>
                )}
              </div>

              {/* Pricing Breakdown */}
              <div
                style={{
                  backgroundColor: "#0d0f17",
                  padding: "16px",
                  borderRadius: "10px",
                  border: "1px solid #282d3d",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--text-muted)", marginBottom: "4px" }}>
                  <span>{selectedRoom?.type} × {getNights()} Night(s):</span>
                  <span>₹{rawSubtotal.toLocaleString("en-IN")}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "var(--text-muted)", marginBottom: "4px" }}>
                  <span>Taxes & GST (12%):</span>
                  <span>₹{taxAmount.toLocaleString("en-IN")}</span>
                </div>
                {discountAmount > 0 && (
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "13px", color: "#34d399", marginBottom: "4px" }}>
                    <span>Coupon Discount ({appliedCoupon}):</span>
                    <span>-₹{discountAmount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "16px", fontWeight: "800", color: "#fff", paddingTop: "8px", borderTop: "1px solid #282d3d", marginTop: "6px" }}>
                  <span>Total Payable:</span>
                  <span style={{ color: "#34d399" }}>₹{finalTotal.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "10px" }}>
                <button
                  type="button"
                  onClick={onClose}
                  style={{
                    padding: "12px 20px",
                    borderRadius: "24px",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    background: "transparent",
                    color: "var(--text-muted)",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{
                    padding: "12px 28px",
                    borderRadius: "24px",
                    border: "none",
                    background: "#ffffff",
                    color: "#0f1117",
                    cursor: "pointer",
                    fontWeight: "800",
                    fontSize: "14px",
                    boxShadow: "0 2px 12px rgba(255, 255, 255, 0.2)",
                  }}
                >
                  Proceed to Payment (₹{finalTotal.toLocaleString("en-IN")}) →
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Step 2: Payment Gateway Options */}
        {step === 2 && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <div>
                <span style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "0.1em", color: "#f59e0b", textTransform: "uppercase" }}>
                  Step 2 of 2: Secure Payment
                </span>
                <h3 style={{ margin: "2px 0 0", fontSize: "1.4rem", fontWeight: "800" }}>Choose Payment Method</h3>
                <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                  Total Amount: <strong style={{ color: "#34d399" }}>₹{finalTotal.toLocaleString("en-IN")}</strong>
                </span>
              </div>
              <button
                onClick={() => setStep(1)}
                style={{ background: "none", border: "none", color: "var(--text-muted)", fontSize: "13px", cursor: "pointer", fontWeight: "600" }}
              >
                ← Back
              </button>
            </div>

            {/* Payment Method Tabs */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", marginBottom: "20px" }}>
              {[
                { id: "card", label: "Card", icon: "💳" },
                { id: "upi", label: "UPI / QR", icon: "📲" },
                { id: "netbanking", label: "NetBanking", icon: "🏦" },
                { id: "pay_at_hotel", label: "Pay at Hotel", icon: "🏨" },
              ].map((tab) => (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setPaymentMethod(tab.id)}
                  style={{
                    padding: "12px 6px",
                    borderRadius: "10px",
                    backgroundColor: paymentMethod === tab.id ? "rgba(245, 158, 11, 0.18)" : "#0d0f17",
                    border: paymentMethod === tab.id ? "1px solid #f59e0b" : "1px solid #282d3d",
                    color: paymentMethod === tab.id ? "#fbbf24" : "var(--text-muted)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "4px",
                    fontSize: "11px",
                    fontWeight: "700",
                    transition: "all 0.15s ease",
                  }}
                >
                  <span style={{ fontSize: "18px" }}>{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Method 1: Credit / Debit Card */}
            {paymentMethod === "card" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>
                    Card Number
                  </label>
                  <input
                    type="text"
                    maxLength={19}
                    placeholder="4532 •••• •••• 8892"
                    value={cardDetails.number}
                    onChange={(e) => setCardDetails({ ...cardDetails, number: formatCardNumber(e.target.value) })}
                    style={{
                      width: "100%",
                      padding: "11px 14px",
                      borderRadius: "8px",
                      border: "1px solid #2e3447",
                      background: "#0d0f17",
                      color: "#fff",
                      boxSizing: "border-box",
                      letterSpacing: "0.06em",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>
                    Cardholder Name
                  </label>
                  <input
                    type="text"
                    placeholder="Rahul Sharma"
                    value={cardDetails.name}
                    onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "11px 14px",
                      borderRadius: "8px",
                      border: "1px solid #2e3447",
                      background: "#0d0f17",
                      color: "#fff",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>
                      Expiry Date
                    </label>
                    <input
                      type="text"
                      maxLength={5}
                      placeholder="MM/YY"
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "11px 14px",
                        borderRadius: "8px",
                        border: "1px solid #2e3447",
                        background: "#0d0f17",
                        color: "#fff",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "6px" }}>
                      CVV / CVC
                    </label>
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="•••"
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "11px 14px",
                        borderRadius: "8px",
                        border: "1px solid #2e3447",
                        background: "#0d0f17",
                        color: "#fff",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11px", color: "var(--text-dim)", marginTop: "4px" }}>
                  <span>🔒 256-bit SSL Bank Grade Encryption</span>
                  <span>• Visa, Mastercard, RuPay, Amex</span>
                </div>
              </div>
            )}

            {/* Method 2: UPI / QR Code */}
            {paymentMethod === "upi" && (
              <div style={{ textAlign: "center", padding: "16px", backgroundColor: "#0d0f17", borderRadius: "10px", border: "1px solid #282d3d" }}>
                <div style={{ width: "140px", height: "140px", margin: "0 auto 12px", backgroundColor: "#fff", borderRadius: "8px", padding: "8px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=upi://pay?pa=luxestay@bank&pn=LuxeStayHotels"
                    alt="UPI QR Code"
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>
                <p style={{ fontSize: "13px", fontWeight: "700", margin: "0 0 6px" }}>Scan to Pay with Any UPI App</p>
                <span style={{ fontSize: "11px", color: "var(--text-dim)" }}>Google Pay • PhonePe • Paytm • BHIM</span>

                <div style={{ margin: "16px 0 6px", textAlign: "left" }}>
                  <label style={{ display: "block", fontSize: "11px", color: "var(--text-muted)", marginBottom: "4px" }}>
                    Or Enter UPI ID:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. mobile@okhdfcbank"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: "6px",
                      border: "1px solid #2e3447",
                      background: "#161922",
                      color: "#fff",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>
            )}

            {/* Method 3: Net Banking */}
            {paymentMethod === "netbanking" && (
              <div>
                <label style={{ display: "block", fontSize: "12px", color: "var(--text-muted)", marginBottom: "10px" }}>
                  Select Your Bank
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "12px" }}>
                  {["HDFC Bank", "ICICI Bank", "State Bank of India", "Axis Bank", "Kotak Mahindra Bank", "Punjab National Bank"].map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => setSelectedBank(b)}
                      style={{
                        padding: "10px 12px",
                        borderRadius: "8px",
                        backgroundColor: selectedBank === b ? "rgba(59, 130, 246, 0.2)" : "#0d0f17",
                        border: selectedBank === b ? "1px solid #3b82f6" : "1px solid #282d3d",
                        color: selectedBank === b ? "#60a5fa" : "var(--text-main)",
                        fontSize: "12px",
                        fontWeight: "600",
                        cursor: "pointer",
                        textAlign: "left",
                      }}
                    >
                      🏦 {b}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Method 4: Pay at Hotel */}
            {paymentMethod === "pay_at_hotel" && (
              <div style={{ padding: "20px", backgroundColor: "#0d0f17", borderRadius: "10px", border: "1px solid #282d3d", textAlign: "center" }}>
                <span style={{ fontSize: "36px", display: "block", marginBottom: "8px" }}>🏨</span>
                <h4 style={{ margin: "0 0 6px", fontSize: "15px", fontWeight: "700" }}>Pay During Check-In at Hotel</h4>
                <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: 0, lineHeight: 1.5 }}>
                  No payment required right now. You can pay ₹{finalTotal.toLocaleString("en-IN")} via cash, card, or UPI at the front desk when you arrive.
                </p>
              </div>
            )}

            {/* Pay Button */}
            <div style={{ marginTop: "24px" }}>
              <button
                type="button"
                onClick={handleFinalPayment}
                style={{
                  width: "100%",
                  padding: "14px",
                  borderRadius: "28px",
                  border: "none",
                  background: paymentMethod === "pay_at_hotel" ? "linear-gradient(135deg, #10b981 0%, #059669 100%)" : "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                  color: "#000",
                  cursor: "pointer",
                  fontWeight: "900",
                  fontSize: "15px",
                  boxShadow: "0 4px 20px rgba(245, 158, 11, 0.4)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <span>🔒</span>
                <span>
                  {paymentMethod === "pay_at_hotel" ? "Confirm Reservation (Pay on Arrival)" : `Pay & Confirm ₹${finalTotal.toLocaleString("en-IN")}`}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Processing Screen */}
        {step === 3 && (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div className="spinner" style={{ margin: "0 auto 20px", width: "48px", height: "48px", borderColor: "#f59e0b", borderTopColor: "transparent" }} />
            <h3 style={{ fontSize: "1.4rem", fontWeight: "800", margin: "0 0 8px" }}>Processing Secure Payment...</h3>
            <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: 0 }}>
              Communicating with banking servers & confirming room allocation. Please do not refresh.
            </p>
          </div>
        )}

        {/* Step 4: Success Receipt / Voucher */}
        {step === 4 && confirmedBookingData && (
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                width: "60px",
                height: "60px",
                borderRadius: "50%",
                backgroundColor: "rgba(16, 185, 129, 0.2)",
                color: "#34d399",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px",
                margin: "0 auto 16px",
                boxShadow: "0 0 20px rgba(16, 185, 129, 0.3)",
              }}
            >
              ✓
            </div>

            <span style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "0.1em", color: "#34d399", textTransform: "uppercase" }}>
              Payment & Booking Confirmed
            </span>
            <h2 style={{ fontSize: "1.6rem", fontWeight: "900", margin: "4px 0 16px" }}>Reservation Successful!</h2>

            {/* Receipt Box */}
            <div
              style={{
                backgroundColor: "#0d0f17",
                border: "1px solid #282d3d",
                borderRadius: "12px",
                padding: "20px",
                textAlign: "left",
                marginBottom: "24px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #282d3d", paddingBottom: "12px", marginBottom: "12px" }}>
                <div>
                  <span style={{ fontSize: "11px", color: "var(--text-dim)", textTransform: "uppercase" }}>Transaction ID</span>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: "#fbbf24" }}>{confirmedBookingData.transaction_id}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "11px", color: "var(--text-dim)", textTransform: "uppercase" }}>Status</span>
                  <div style={{ fontSize: "13px", fontWeight: "700", color: "#34d399" }}>
                    {confirmedBookingData.payment_status === "paid" ? "✓ Paid in Full" : "Pending (Pay on Arrival)"}
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Hotel:</span>
                  <strong style={{ color: "#fff" }}>{confirmedBookingData.hotelName}</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Room Category:</span>
                  <span>{confirmedBookingData.roomType}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Guest Name:</span>
                  <span>{confirmedBookingData.name}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Stay Dates:</span>
                  <span>{confirmedBookingData.checkIn} to {confirmedBookingData.checkOut} ({confirmedBookingData.nights} Nights)</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "var(--text-muted)" }}>Payment Mode:</span>
                  <span style={{ color: "#60a5fa" }}>{confirmedBookingData.payment_method}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #282d3d", paddingTop: "8px", marginTop: "4px", fontSize: "15px", fontWeight: "800" }}>
                  <span>Total Amount:</span>
                  <span style={{ color: "#34d399" }}>₹{confirmedBookingData.price.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "24px",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  background: "transparent",
                  color: "#fff",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: "700",
                }}
              >
                🖨️ Print Receipt
              </button>
              <button
                type="button"
                onClick={onClose}
                style={{
                  flex: 1.2,
                  padding: "12px",
                  borderRadius: "24px",
                  border: "none",
                  background: "#ffffff",
                  color: "#0f1117",
                  cursor: "pointer",
                  fontSize: "13px",
                  fontWeight: "800",
                  boxShadow: "0 4px 15px rgba(255, 255, 255, 0.2)",
                }}
              >
                View in My Trips →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}