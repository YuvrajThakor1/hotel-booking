import React from "react";

export default function MyBookings({ bookings }) {
  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ color: "#fff" }}>My Bookings</h2>
      {bookings.length === 0 ? (
        <p style={{ color: "#888" }}>Abhi tak koi booking nahi hui hai.</p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {bookings.map((b) => (
            <div
              key={b.id}
              style={{
                backgroundColor: "#1e1e1e",
                padding: "16px",
                borderRadius: "8px",
                border: "1px solid #333",
                color: "#fff"
              }}
            >
              <h3 style={{ margin: "0 0 6px 0" }}>{b.hotelName}</h3>
              <p style={{ margin: "4px 0", color: "#aaa" }}>
                Guest: <strong>{b.name}</strong> ({b.email})
              </p>
              <p style={{ margin: "4px 0", color: "#aaa" }}>
                Dates: {b.checkIn} se {b.checkOut}
              </p>
              <p style={{ margin: "6px 0 0 0", color: "#4caf50", fontWeight: "bold" }}>
                Price: ₹{b.price}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}