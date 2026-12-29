import React, { useState, useEffect } from "react";
import { fetchHotels } from "../services/api";

const fallbackHotels = [
  {
    id: 1,
    name: "The Grand Horizon Palace & Resort",
    location: "Goa, India",
    price_per_night: 4200,
    rating: 4.9,
    reviews: 218,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80",
    amenities: ["Ocean View", "Private Beach", "Spa & Wellness", "Infinity Pool"]
  },
  {
    id: 2,
    name: "Himalayan Pine Sanctuary",
    location: "Manali, India",
    price_per_night: 3200,
    rating: 4.8,
    reviews: 140,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=80",
    amenities: ["Mountain View", "Heated Pool", "Campfire BBQ", "Nature Trails"]
  },
  {
    id: 3,
    name: "The Royal Lakefront Palace",
    location: "Udaipur, India",
    price_per_night: 5400,
    rating: 4.9,
    reviews: 320,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=80",
    amenities: ["Lake View", "Heritage Dining", "Royal Suites", "Boat Transfer"]
  },
  {
    id: 4,
    name: "Urban Skyline Luxury Suites",
    location: "Mumbai, India",
    price_per_night: 3600,
    rating: 4.7,
    reviews: 195,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop&q=80",
    amenities: ["Rooftop Bar", "City Skyline", "Fitness Club", "Airport Pickup"]
  }
];

export default function HotelList({ onBookNow, onViewDetails, searchTerm = "", selectedCity = "All" }) {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchTerm);
  const [maxPrice, setMaxPrice] = useState(10000);
  const [cityFilter, setCityFilter] = useState(selectedCity);

  useEffect(() => {
    setSearch(searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    setCityFilter(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    const loadHotels = async () => {
      try {
        const res = await fetchHotels();
        if (res.data && res.data.length > 0) {
          setHotels(res.data);
        } else {
          setHotels(fallbackHotels);
        }
      } catch (err) {
        console.warn("Using fallback hotels data.");
        setHotels(fallbackHotels);
      } finally {
        setLoading(false);
      }
    };
    loadHotels();
  }, []);

  const cities = ["All", "Goa", "Mumbai", "Udaipur", "Manali", "Jaipur"];

  const filteredHotels = hotels.filter((hotel) => {
    const term = search.toLowerCase();
    const matchesSearch =
      !term ||
      hotel.name.toLowerCase().includes(term) ||
      hotel.location.toLowerCase().includes(term);

    const matchesCity =
      cityFilter === "All" ||
      hotel.location.toLowerCase().includes(cityFilter.toLowerCase());

    const hotelPrice = Number(hotel.price_per_night || hotel.price || 0);
    const matchesPrice = hotelPrice <= maxPrice;

    return matchesSearch && matchesCity && matchesPrice;
  });

  return (
    <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
      {/* City Filter Pills */}
      <div
        className="hotel-filters"
        id="destinations"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          marginBottom: "28px",
        }}
      >
        <div className="hotel-destination-filters" style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span style={{ fontSize: "13px", fontWeight: "700", color: "var(--text-dim)", marginRight: "6px", textTransform: "uppercase" }}>
            Destinations:
          </span>
          {cities.map((c) => {
            const active = cityFilter === c;
            return (
              <button
                key={c}
                onClick={() => setCityFilter(c)}
                style={{
                  padding: "7px 18px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: active ? "700" : "500",
                  cursor: "pointer",
                  backgroundColor: active ? "#ffffff" : "rgba(255, 255, 255, 0.05)",
                  color: active ? "#0f1117" : "var(--text-muted)",
                  border: active ? "1px solid #ffffff" : "1px solid var(--border-color)",
                  transition: "all 0.2s ease",
                }}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* Quick price filter */}
        <div className="hotel-price-filter" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
            Max: <strong style={{ color: "#fff" }}>₹{maxPrice.toLocaleString("en-IN")}</strong>
          </span>
          <input
            type="range"
            min="1500"
            max="15000"
            step="500"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            style={{ width: "120px", cursor: "pointer", accentColor: "#f59e0b" }}
          />
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "var(--text-muted)" }}>
          <div className="spinner" style={{ margin: "0 auto 12px" }} />
          Loading luxury stays...
        </div>
      ) : filteredHotels.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            backgroundColor: "var(--bg-card)",
            borderRadius: "var(--radius-md)",
            border: "1px solid var(--border-color)",
          }}
        >
          <p style={{ fontSize: "18px", fontWeight: "700", marginBottom: "8px" }}>No hotels found</p>
          <p style={{ fontSize: "14px", color: "var(--text-muted)", margin: 0 }}>
            Try choosing "All" destinations or increasing your price filter.
          </p>
        </div>
      ) : (
        /* Hotel Cards Grid - Marriott Luxury Style */
        <div
          className="hotel-card-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
            gap: "28px",
          }}
        >
          {filteredHotels.map((hotel) => (
            <div
              key={hotel.id}
              style={{
                backgroundColor: "#161922",
                borderRadius: "14px",
                overflow: "hidden",
                border: "1px solid #282d3d",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.4)",
                transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = "rgba(245, 158, 11, 0.4)";
                e.currentTarget.style.boxShadow = "0 14px 30px rgba(0, 0, 0, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "#282d3d";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.4)";
              }}
            >
              {/* Photo Banner */}
              <div style={{ position: "relative", height: "230px", overflow: "hidden" }}>
                <img
                  src={hotel.image || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80"}
                  alt={hotel.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "14px",
                    right: "14px",
                    backgroundColor: "rgba(10, 12, 18, 0.85)",
                    backdropFilter: "blur(8px)",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "700",
                    color: "#fbbf24",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                  }}
                >
                  ★ {hotel.rating || "4.8"}
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: "22px", display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: "600", color: "#f59e0b", letterSpacing: "0.05em", textTransform: "uppercase", marginBottom: "4px" }}>
                    📍 {hotel.location}
                  </div>
                  <h3 style={{ fontSize: "1.25rem", fontWeight: "800", color: "#ffffff", margin: "0 0 8px 0", lineHeight: 1.3 }}>
                    {hotel.name}
                  </h3>

                  {/* Amenities Tags */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", margin: "12px 0" }}>
                    {(hotel.amenities || ["Free Wi-Fi", "Pool", "Spa"]).slice(0, 3).map((am, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: "11px",
                          fontWeight: "500",
                          color: "var(--text-muted)",
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          padding: "3px 8px",
                          borderRadius: "4px",
                          border: "1px solid rgba(255, 255, 255, 0.06)",
                        }}
                      >
                        {am}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price & Actions */}
                <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "16px" }}>
                    <div>
                      <span style={{ fontSize: "11px", color: "var(--text-dim)", textTransform: "uppercase", display: "block" }}>
                        Starting from
                      </span>
                      <span style={{ fontSize: "1.45rem", fontWeight: "900", color: "#ffffff" }}>
                        ₹{(hotel.price_per_night || hotel.price || 0).toLocaleString("en-IN")}
                      </span>
                      <span style={{ fontSize: "12px", color: "var(--text-dim)", marginLeft: "4px" }}>/ night</span>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      onClick={() => onViewDetails && onViewDetails(hotel)}
                      style={{
                        flex: 1,
                        backgroundColor: "transparent",
                        color: "#ffffff",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        padding: "10px",
                        borderRadius: "24px",
                        cursor: "pointer",
                        fontWeight: "600",
                        fontSize: "13px",
                      }}
                    >
                      View Property
                    </button>
                    <button
                      onClick={() => onBookNow(hotel)}
                      style={{
                        flex: 1.2,
                        backgroundColor: "#ffffff",
                        color: "#0f1117",
                        border: "none",
                        padding: "10px",
                        borderRadius: "24px",
                        cursor: "pointer",
                        fontWeight: "800",
                        fontSize: "13px",
                        boxShadow: "0 2px 10px rgba(255, 255, 255, 0.2)",
                      }}
                    >
                      Reserve Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
