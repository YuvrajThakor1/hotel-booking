import React from "react";

export default function HotelDetailsModal({ hotel, onClose, onBookNow }) {
  if (!hotel) return null;

  const rooms = hotel.rooms && hotel.rooms.length > 0 ? hotel.rooms : [
    { id: 1, type: "Deluxe Sea View Room", price_per_night: hotel.price, capacity: 2, status: "available" },
    { id: 2, type: "Executive Luxury Suite", price_per_night: Math.round(hotel.price * 1.5), capacity: 4, status: "available" },
  ];

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundColor: "rgba(0,0,0,0.75)",
      backdropFilter: "blur(6px)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: "var(--bg-card)",
        borderRadius: "var(--radius-lg)",
        width: "90%",
        maxWidth: "650px",
        maxHeight: "90vh",
        overflowY: "auto",
        border: "1px solid var(--border-color)",
        color: "var(--text-main)",
        boxShadow: "var(--shadow-xl)"
      }}>
        <div style={{ position: "relative", height: "240px" }}>
          <img 
            src={hotel.image || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80"} 
            alt={hotel.name} 
            style={{ width: "100%", height: "100%", objectFit: "cover" }} 
          />
          <div style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            backgroundColor: "rgba(15, 17, 23, 0.8)",
            backdropFilter: "blur(6px)",
            padding: "4px 10px",
            borderRadius: "var(--radius-full)",
            fontSize: "13px",
            fontWeight: "700",
            color: "#fbbf24"
          }}>
            ⭐ {hotel.rating || "4.5"} / 5
          </div>
        </div>

        <div style={{ padding: "24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
            <div>
              <h2 style={{ fontSize: "1.4rem", marginBottom: "4px" }}>{hotel.name}</h2>
              <p style={{ color: "var(--text-muted)", fontSize: "14px", margin: 0 }}>📍 {hotel.location}</p>
            </div>
          </div>

          <h4 style={{ margin: "0 0 10px 0", fontSize: "13px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
            Included Amenities
          </h4>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
            <span style={{ background: "var(--bg-input)", border: "1px solid var(--border-color)", padding: "5px 12px", borderRadius: "var(--radius-full)", fontSize: "12px" }}>📶 Free High-Speed WiFi</span>
            <span style={{ background: "var(--bg-input)", border: "1px solid var(--border-color)", padding: "5px 12px", borderRadius: "var(--radius-full)", fontSize: "12px" }}>🏊 Infinity Pool</span>
            <span style={{ background: "var(--bg-input)", border: "1px solid var(--border-color)", padding: "5px 12px", borderRadius: "var(--radius-full)", fontSize: "12px" }}>🍳 Breakfast Included</span>
            <span style={{ background: "var(--bg-input)", border: "1px solid var(--border-color)", padding: "5px 12px", borderRadius: "var(--radius-full)", fontSize: "12px" }}>❄️ Climate Control</span>
          </div>

          <hr style={{ borderColor: "var(--border-color)", margin: "16px 0" }} />

          {/* Available Rooms List */}
          <h4 style={{ margin: "0 0 12px 0", fontSize: "14px", color: "var(--text-main)" }}>
            Select a Room Category
          </h4>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "24px" }}>
            {rooms.map((room) => (
              <div
                key={room.id || room.room_number}
                style={{
                  backgroundColor: "var(--bg-input)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "var(--radius-sm)",
                  padding: "14px 16px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px"
                }}
              >
                <div>
                  <h4 style={{ margin: "0 0 4px 0", fontSize: "14px", color: "var(--text-main)" }}>
                    {room.type}
                  </h4>
                  <div style={{ display: "flex", gap: "10px", fontSize: "12px", color: "var(--text-muted)" }}>
                    <span>👥 Max {room.capacity} Guests</span>
                    <span>•</span>
                    <span style={{ color: "var(--success)" }}>🟢 Available</span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ fontSize: "1.15rem", fontWeight: "800", color: "var(--success)" }}>
                      ₹{room.price_per_night || hotel.price}
                    </span>
                    <span style={{ fontSize: "11px", color: "var(--text-dim)", display: "block" }}>per night</span>
                  </div>

                  <button
                    onClick={() => {
                      onClose();
                      onBookNow(hotel, room);
                    }}
                    style={{
                      backgroundColor: "var(--primary)",
                      color: "#fff",
                      border: "none",
                      padding: "8px 14px",
                      borderRadius: "var(--radius-sm)",
                      cursor: "pointer",
                      fontSize: "12px",
                      fontWeight: "700"
                    }}
                  >
                    Select Room
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
            <button 
              onClick={onClose} 
              style={{
                padding: "10px 20px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid var(--border-color)",
                background: "transparent",
                color: "var(--text-muted)",
                cursor: "pointer",
                fontWeight: "600"
              }}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}