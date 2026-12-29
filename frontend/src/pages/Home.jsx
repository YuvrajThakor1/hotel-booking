import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import HotelList from "../components/HotelList";
import BookingModal from "../components/BookingModal";
import { createBooking } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [selectedRoom, setSelectedRoom] = useState(null);

  // Search Capsule State
  const [searchDestination, setSearchDestination] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [checkInDate, setCheckInDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0];
  });
  const [checkOutDate, setCheckOutDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 2);
    return tomorrow.toISOString().split("T")[0];
  });

  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    setActiveSearch(searchDestination);
    const element = document.getElementById("hotel-catalog");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBookNow = (hotel, room = null) => {
    if (!isAuthenticated) {
      alert("Please sign in or create an account to book your stay!");
      navigate("/login");
      return;
    }
    setSelectedHotel(hotel);
    setSelectedRoom(room);
  };

  const handleViewDetails = (hotel) => {
    navigate(`/hotels/${hotel.id}`);
  };

  const handleConfirmBooking = async (bookingData) => {
    try {
      await createBooking({
        hotel_id: bookingData.hotelId || selectedHotel?.id,
        hotel_name: bookingData.hotelName,
        room_id: bookingData.roomId || selectedRoom?.id || 1,
        room_type: bookingData.roomType || selectedRoom?.type || "Standard Room",
        name: bookingData.name || user?.name,
        email: bookingData.email || user?.email,
        check_in: bookingData.checkIn || checkInDate,
        check_out: bookingData.checkOut || checkOutDate,
        total_price: bookingData.price,
        payment_method: bookingData.payment_method || "Credit Card",
        payment_status: bookingData.payment_status || "paid",
        transaction_id: bookingData.transaction_id || ("TXN_" + Date.now()),
      });

      // No blocking alert, user gets the animated voucher in modal
    } catch (err) {
      console.error("Booking Error:", err);
    }
  };

  return (
    <div>
      {/* Marriott Bonvoy Inspired Hero Section */}
      <section
        className="home-hero"
        style={{
          position: "relative",
          minHeight: "560px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "40px 48px 60px",
          backgroundImage:
            "linear-gradient(to bottom, rgba(10, 12, 18, 0.45) 0%, rgba(10, 12, 18, 0.88) 100%), url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=2000&auto=format&fit=crop&q=90')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Floating Search Capsule Bar (Marriott Style) */}
        <div style={{ maxWidth: "1080px", width: "100%", margin: "0 auto 30px" }}>
          <form
            className="home-search-form"
            onSubmit={handleSearchSubmit}
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "16px",
              padding: "10px 16px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              boxShadow: "0 16px 40px rgba(0, 0, 0, 0.6)",
              flexWrap: "wrap",
            }}
          >
            {/* Destination Input */}
            <div className="home-search-field" style={{ flex: "1 1 280px", padding: "8px 16px", borderRight: "1px solid #e2e8f0" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: "800",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#64748b",
                  marginBottom: "4px",
                }}
              >
                📍 Destination
              </label>
              <input
                type="text"
                placeholder="Where can we take you? (e.g. Goa, Mumbai)"
                value={searchDestination}
                onChange={(e) => setSearchDestination(e.target.value)}
                style={{
                  width: "100%",
                  border: "none",
                  outline: "none",
                  fontSize: "15px",
                  fontWeight: "600",
                  color: "#0f172a",
                  backgroundColor: "transparent",
                  padding: 0,
                }}
              />
            </div>

            {/* Dates Input */}
            <div className="home-search-field" style={{ flex: "1 1 240px", padding: "8px 16px", borderRight: "1px solid #e2e8f0" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: "800",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#64748b",
                  marginBottom: "4px",
                }}
              >
                📅 Dates (Check-In / Out)
              </label>
              <div className="home-date-range" style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                <input
                  className="home-date-input"
                  type="date"
                  value={checkInDate}
                  onChange={(e) => setCheckInDate(e.target.value)}
                  style={{
                    border: "none",
                    outline: "none",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#0f172a",
                    backgroundColor: "transparent",
                    cursor: "pointer",
                  }}
                />
                <span style={{ color: "#94a3b8" }}>—</span>
                <input
                  className="home-date-input"
                  type="date"
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  style={{
                    border: "none",
                    outline: "none",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#0f172a",
                    backgroundColor: "transparent",
                    cursor: "pointer",
                  }}
                />
              </div>
            </div>

            {/* Rooms & Guests */}
            <div className="home-search-field" style={{ flex: "1 1 180px", padding: "8px 16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: "800",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#64748b",
                  marginBottom: "4px",
                }}
              >
                👥 Guests & Rooms
              </label>
              <div style={{ fontSize: "14px", fontWeight: "600", color: "#0f172a" }}>
                1 Room, 2 Guests
              </div>
            </div>

            {/* Find Hotels Black Pill Button */}
            <button
              className="home-search-button"
              type="submit"
              style={{
                backgroundColor: "#111827",
                color: "#ffffff",
                border: "none",
                borderRadius: "30px",
                padding: "16px 36px",
                fontSize: "15px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)",
                transition: "all 0.2s ease",
              }}
            >
              <span>🔍</span> Find Hotels
            </button>
          </form>
        </div>

        {/* Hero Bottom Banner Text (Marriott Style) */}
        <div style={{ maxWidth: "720px", marginTop: "auto" }}>
          <div
            style={{
              display: "inline-block",
              fontSize: "11px",
              fontWeight: "900",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#fbbf24",
              marginBottom: "12px",
            }}
          >
            MEMBER EXCLUSIVE OFFER
          </div>

          <h1
            className="home-hero__title"
            style={{
              fontSize: "2.8rem",
              fontWeight: "900",
              letterSpacing: "-0.02em",
              lineHeight: 1.15,
              color: "#ffffff",
              marginBottom: "14px",
            }}
          >
            Enjoy Handcrafted Luxury Stays & Resort Escapes
          </h1>

          <p
            style={{
              fontSize: "16px",
              color: "rgba(255, 255, 255, 0.85)",
              lineHeight: 1.5,
              marginBottom: "24px",
              maxWidth: "560px",
            }}
          >
            Make the most of your travels with guaranteed best member rates, verified suites, and instant confirmations.
          </p>

          <button
            onClick={() => {
              const el = document.getElementById("hotel-catalog");
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              backgroundColor: "#ffffff",
              color: "#0f172a",
              border: "none",
              borderRadius: "28px",
              padding: "12px 32px",
              fontSize: "14px",
              fontWeight: "800",
              cursor: "pointer",
              boxShadow: "0 4px 18px rgba(0, 0, 0, 0.4)",
            }}
          >
            Book Now
          </button>
        </div>
      </section>

      {/* Special Offers Section */}
      <section
        className="home-benefits-section"
        id="offers"
        style={{
          padding: "50px 48px",
          backgroundColor: "#0d0f17",
          borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div style={{ marginBottom: "28px" }}>
            <span style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "0.12em", color: "#f59e0b", textTransform: "uppercase" }}>
              Member Benefits
            </span>
            <h2 style={{ fontSize: "1.8rem", fontWeight: "800", margin: "4px 0 0", color: "#fff" }}>
              Why Book Directly With LuxeStay
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "24px",
            }}
          >
            <div
              style={{
                backgroundColor: "#161922",
                border: "1px solid #282d3d",
                borderRadius: "12px",
                padding: "24px",
              }}
            >
              <div style={{ fontSize: "28px", marginBottom: "12px" }}>🌟</div>
              <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "8px", color: "#fff" }}>
                Guaranteed Best Rates
              </h3>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>
                Enjoy exclusive member pricing and zero hidden booking fees across all luxury properties.
              </p>
            </div>

            <div
              style={{
                backgroundColor: "#161922",
                border: "1px solid #282d3d",
                borderRadius: "12px",
                padding: "24px",
              }}
            >
              <div style={{ fontSize: "28px", marginBottom: "12px" }}>⚡</div>
              <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "8px", color: "#fff" }}>
                Instant Confirmation
              </h3>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>
                Direct integration with hotel inventory ensures instant room allocation and immediate check-in vouchers.
              </p>
            </div>

            <div
              style={{
                backgroundColor: "#161922",
                border: "1px solid #282d3d",
                borderRadius: "12px",
                padding: "24px",
              }}
            >
              <div style={{ fontSize: "28px", marginBottom: "12px" }}>🛡️</div>
              <h3 style={{ fontSize: "16px", fontWeight: "700", marginBottom: "8px", color: "#fff" }}>
                Flexible Cancellation
              </h3>
              <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: 0, lineHeight: 1.6 }}>
                Change of plans? Easily cancel or modify your reservations with one click from your personal dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hotel Catalog Section */}
      <section className="home-catalog-section" id="hotel-catalog" style={{ padding: "50px 48px 80px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto 28px" }}>
          <span style={{ fontSize: "11px", fontWeight: "800", letterSpacing: "0.12em", color: "#f59e0b", textTransform: "uppercase" }}>
            Curated Portfolio
          </span>
          <h2 style={{ fontSize: "1.8rem", fontWeight: "800", margin: "4px 0 0", color: "#fff" }}>
            Explore Luxury Properties
          </h2>
        </div>

        <HotelList
          searchTerm={activeSearch}
          onBookNow={handleBookNow}
          onViewDetails={handleViewDetails}
        />
      </section>

      {/* Booking Confirmation Modal */}
      {selectedHotel && (
        <BookingModal
          hotel={selectedHotel}
          initialRoom={selectedRoom}
          checkIn={checkInDate}
          checkOut={checkOutDate}
          onClose={() => {
            setSelectedHotel(null);
            setSelectedRoom(null);
          }}
          onConfirm={handleConfirmBooking}
        />
      )}
    </div>
  );
}
