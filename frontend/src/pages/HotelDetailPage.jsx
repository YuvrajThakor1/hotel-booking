import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { fetchHotelDetails, createBooking } from "../services/api";
import { useAuth } from "../context/AuthContext";
import BookingModal from "../components/BookingModal";

const fallbackHotelsData = {
  1: {
    id: 1,
    name: "Grand Palace Resort",
    location: "Goa, India",
    price: 3500,
    rating: 4.8,
    reviews: 142,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&auto=format&fit=crop&q=80",
    description:
      "Experience unmatched opulence by the Arabian Sea. Grand Palace Resort offers direct beachfront access, infinity pools, Michelin-inspired dining, and signature spa treatments tailored for ultimate luxury seekers.",
    amenities: ["Private Beach", "Infinity Pool", "Free High-Speed WiFi", "Spa & Wellness", "Free Breakfast", "24/7 Butler Service"],
    rooms: [
      { id: 101, type: "Deluxe Ocean View", price: 3500, capacity: "2 Adults", bed: "1 King Bed" },
      { id: 102, type: "Executive Beach Suite", price: 5200, capacity: "3 Adults", bed: "1 King Bed + 1 Sofa Bed" },
      { id: 103, type: "Presidential Villa", price: 8500, capacity: "4 Adults", bed: "2 King Beds + Private Pool" },
    ],
  },
  2: {
    id: 2,
    name: "Mountain View Villa",
    location: "Manali, India",
    price: 2800,
    rating: 4.9,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&auto=format&fit=crop&q=80",
    description:
      "Surrounded by snow-capped Himalayan peaks and pine forests, Mountain View Villa offers a peaceful haven with heated rooms, wooden chalets, bonfires, and mountain trekking guides.",
    amenities: ["Himalayan View", "Room Heating", "Campfire & BBQ", "Organic Dining", "Free Parking", "Nature Tours"],
    rooms: [
      { id: 201, type: "Pine Chalet", price: 2800, capacity: "2 Adults", bed: "1 Queen Bed" },
      { id: 202, type: "Himalayan Penthouse", price: 4200, capacity: "3 Adults", bed: "1 King Bed + Balcony" },
    ],
  },
  3: {
    id: 3,
    name: "City Comfort Stay",
    location: "Mumbai, India",
    price: 2200,
    rating: 4.4,
    reviews: 215,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&auto=format&fit=crop&q=80",
    description:
      "Located in the vibrant financial hub, City Comfort Stay offers business travelers and modern tourists fast transit connectivity, ergonomic workspaces, fitness centers, and rooftop dining.",
    amenities: ["Metro Connectivity", "24/7 Room Service", "Gym & Sauna", "Co-working Space", "Buffet Breakfast"],
    rooms: [
      { id: 301, type: "Standard Corporate", price: 2200, capacity: "1-2 Adults", bed: "1 Queen Bed" },
      { id: 302, type: "Executive Skyline Room", price: 3400, capacity: "2 Adults", bed: "1 King Bed" },
    ],
  },
  4: {
    id: 4,
    name: "Lakefront Heritage Hotel",
    location: "Udaipur, India",
    price: 4500,
    rating: 4.9,
    reviews: 184,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&auto=format&fit=crop&q=80",
    description:
      "A restored royal palace perched on the tranquil shores of Lake Pichola. Immerse yourself in Mewari architecture, royal boat rides, authentic Rajasthani gastronomy, and timeless regal charm.",
    amenities: ["Lake Pichola View", "Royal Boat Ride", "Heritage Architecture", "Fine Dining", "Swimming Pool", "Folk Performances"],
    rooms: [
      { id: 401, type: "Royal Heritage Room", price: 4500, capacity: "2 Adults", bed: "1 King Bed" },
      { id: 402, type: "Maharaja Lake Suite", price: 7500, capacity: "2-3 Adults", bed: "1 King Bed + Private Balcony" },
    ],
  },
};

export default function HotelDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    const loadHotel = async () => {
      try {
        const res = await fetchHotelDetails(id);
        if (res.data) {
          setHotel(res.data);
        } else {
          setHotel(fallbackHotelsData[id] || fallbackHotelsData[1]);
        }
      } catch (err) {
        console.warn("Using fallback hotel details:", err);
        setHotel(fallbackHotelsData[id] || fallbackHotelsData[1]);
      } finally {
        setLoading(false);
      }
    };
    loadHotel();
  }, [id]);

  const handleStartBooking = (room) => {
    if (!isAuthenticated) {
      alert("Please log in first to book a room!");
      navigate("/login", { state: { from: { pathname: `/hotels/${id}` } } });
      return;
    }
    setSelectedRoom(room);
    setShowBookingModal(true);
  };

  const handleConfirmBooking = async (bookingData) => {
    try {
      await createBooking({
        hotel_id: hotel.id,
        hotel_name: hotel.name,
        room_id: selectedRoom?.id || 1,
        room_type: selectedRoom?.type || "Standard Room",
        name: bookingData.name || user?.name,
        email: bookingData.email || user?.email,
        check_in: bookingData.checkIn,
        check_out: bookingData.checkOut,
        total_price: bookingData.price,
        payment_method: bookingData.payment_method || "Credit Card",
        payment_status: bookingData.payment_status || "paid",
        transaction_id: bookingData.transaction_id || ("TXN_" + Date.now()),
      });
    } catch (err) {
      console.error("Booking Error:", err);
    }
  };

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "100px 20px", color: "var(--text-muted)" }}>
        Loading hotel details...
      </div>
    );
  }

  if (!hotel) {
    return (
      <div style={{ textAlign: "center", padding: "100px 20px" }}>
        <h2>Hotel Not Found</h2>
        <Link to="/" style={{ color: "var(--primary)" }}>Return to Stays</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "1160px", margin: "32px auto", padding: "0 24px" }}>
      {/* Back button */}
      <Link
        to="/"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          color: "var(--text-muted)",
          textDecoration: "none",
          fontSize: "14px",
          marginBottom: "20px",
          fontWeight: "600",
        }}
      >
        ← Back to all hotels
      </Link>

      {/* Hero Banner & Image */}
      <div
        style={{
          position: "relative",
          height: "440px",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          boxShadow: "var(--shadow-xl)",
          marginBottom: "32px",
        }}
      >
        <img
          src={hotel.image}
          alt={hotel.name}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(15, 17, 23, 0.95) 0%, rgba(15, 17, 23, 0.2) 60%)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "36px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
            <span style={{ fontSize: "14px", color: "var(--warning)" }}>⭐ {hotel.rating}</span>
            <span style={{ color: "var(--text-dim)", fontSize: "13px" }}>({hotel.reviews || 120} verified reviews)</span>
          </div>
          <h1 style={{ fontSize: "2.5rem", fontWeight: "800", margin: "0 0 8px 0" }}>{hotel.name}</h1>
          <p style={{ fontSize: "16px", color: "var(--text-muted)", margin: 0 }}>📍 {hotel.location}</p>
        </div>
      </div>

      {/* Grid: Overview + Booking Box */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "32px", alignItems: "start" }}>
        {/* Left Col: Details & Rooms */}
        <div>
          {/* About */}
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              padding: "28px",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-color)",
              marginBottom: "28px",
            }}
          >
            <h2 style={{ fontSize: "1.4rem", marginBottom: "12px" }}>About this property</h2>
            <p style={{ color: "var(--text-muted)", lineHeight: 1.7, fontSize: "15px", margin: 0 }}>
              {hotel.description}
            </p>
          </div>

          {/* Amenities */}
          <div
            style={{
              backgroundColor: "var(--bg-card)",
              padding: "28px",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-color)",
              marginBottom: "28px",
            }}
          >
            <h2 style={{ fontSize: "1.4rem", marginBottom: "18px" }}>Top Amenities</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "12px" }}>
              {(hotel.amenities || []).map((amenity, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    color: "var(--text-main)",
                    fontSize: "14px",
                  }}
                >
                  <span style={{ color: "var(--success)" }}>✓</span> {amenity}
                </div>
              ))}
            </div>
          </div>

          {/* Available Rooms */}
          <div>
            <h2 style={{ fontSize: "1.6rem", marginBottom: "18px" }}>Select Your Room</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {(hotel.rooms || []).map((room) => (
                <div
                  key={room.id}
                  style={{
                    backgroundColor: "var(--bg-card)",
                    padding: "24px",
                    borderRadius: "var(--radius-md)",
                    border: "1px solid var(--border-color)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px",
                  }}
                >
                  <div>
                    <h3 style={{ margin: "0 0 6px 0", fontSize: "1.2rem" }}>{room.type}</h3>
                    <p style={{ margin: "2px 0", color: "var(--text-muted)", fontSize: "13px" }}>
                      👥 Capacity: {room.capacity} &nbsp;•&nbsp; 🛏️ {room.bed}
                    </p>
                    <span
                      style={{
                        display: "inline-block",
                        backgroundColor: "rgba(16, 185, 129, 0.15)",
                        color: "var(--success)",
                        fontSize: "11px",
                        fontWeight: "700",
                        padding: "2px 8px",
                        borderRadius: "var(--radius-full)",
                        marginTop: "6px",
                      }}
                    >
                      Free Cancellation
                    </span>
                  </div>

                  <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "8px" }}>
                    <div>
                      <span style={{ fontSize: "1.4rem", fontWeight: "800", color: "var(--text-main)" }}>
                        ₹{room.price}
                      </span>
                      <span style={{ fontSize: "12px", color: "var(--text-dim)" }}> / night</span>
                    </div>
                    <button
                      onClick={() => handleStartBooking(room)}
                      style={{
                        backgroundColor: "var(--primary)",
                        color: "#fff",
                        border: "none",
                        padding: "9px 20px",
                        borderRadius: "var(--radius-sm)",
                        fontWeight: "700",
                        fontSize: "13px",
                        cursor: "pointer",
                        boxShadow: "0 2px 10px rgba(59, 130, 246, 0.3)",
                      }}
                    >
                      Reserve Room
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: Sticky Price Summary Card */}
        <div
          style={{
            position: "sticky",
            top: "100px",
            backgroundColor: "var(--bg-card)",
            padding: "28px",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-color)",
            boxShadow: "var(--shadow-lg)",
          }}
        >
          <span style={{ fontSize: "13px", color: "var(--text-dim)" }}>Starting from</span>
          <div style={{ display: "flex", alignItems: "baseline", gap: "6px", marginBottom: "16px" }}>
            <h2 style={{ fontSize: "2rem", fontWeight: "800", margin: 0, color: "var(--text-main)" }}>
              ₹{hotel.price}
            </h2>
            <span style={{ color: "var(--text-muted)", fontSize: "14px" }}>/ night</span>
          </div>

          <div
            style={{
              borderTop: "1px solid var(--border-color)",
              borderBottom: "1px solid var(--border-color)",
              padding: "16px 0",
              margin: "16px 0",
              fontSize: "13px",
              color: "var(--text-muted)",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            <div>✨ Instant Booking Confirmation</div>
            <div>🛡️ Best Price Guarantee</div>
            <div>💳 No Booking Fees</div>
          </div>

          <button
            onClick={() => handleStartBooking(hotel.rooms ? hotel.rooms[0] : null)}
            style={{
              width: "100%",
              padding: "14px",
              backgroundColor: "var(--primary)",
              color: "#fff",
              border: "none",
              borderRadius: "var(--radius-sm)",
              fontWeight: "700",
              fontSize: "15px",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(59, 130, 246, 0.4)",
            }}
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          hotel={hotel}
          initialRoom={selectedRoom}
          onClose={() => setShowBookingModal(false)}
          onConfirm={handleConfirmBooking}
        />
      )}
    </div>
  );
}
