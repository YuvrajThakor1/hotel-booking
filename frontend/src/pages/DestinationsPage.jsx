import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchHotels } from "../services/api";

const DESTINATION_CARDS = [
  {
    city: "Goa",
    tagline: "Sun-Kissed Beaches & Private Coastal Villas",
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800&auto=format&fit=crop&q=80",
    description: "Relax by the Arabian sea with infinity pools, vibrant beach clubs, and serene tropical gardens.",
  },
  {
    city: "Udaipur",
    tagline: "City of Lakes & Royal Heritage Palaces",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&auto=format&fit=crop&q=80",
    description: "Experience royal luxury with private lake boat cruises, fine dining pavilions, and regal suites.",
  },
  {
    city: "Manali",
    tagline: "Snow-Capped Himalayan Escapes & Pine Chalets",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&auto=format&fit=crop&q=80",
    description: "Breathe fresh mountain air with bonfire BBQ evenings, heated luxury rooms, and trekking vistas.",
  },
  {
    city: "Mumbai",
    tagline: "Vibrant Skyline & Executive Coastal Stays",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&auto=format&fit=crop&q=80",
    description: "The heartbeat of commerce and culture, featuring premium corporate suites and rooftop bars.",
  },
  {
    city: "Jaipur",
    tagline: "The Pink City & Grand Royal Haveli Retreats",
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800&auto=format&fit=crop&q=80",
    description: "Step into timeless Rajasthani grandeur with architectural heritage and luxury wellness spas.",
  },
  {
    city: "Kerala",
    tagline: "Tranquil Backwaters & Ayurvedic Forest Spas",
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800&auto=format&fit=crop&q=80",
    description: "Cruise serene palm-fringed waters and rejuvenate with ancient traditional ayurvedic therapies.",
  },
];

export default function DestinationsPage() {
  const navigate = useNavigate();
  const [selectedCity, setSelectedCity] = useState("All");
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetchHotels();
        setHotels(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filteredHotels = selectedCity === "All"
    ? hotels
    : hotels.filter((h) => h.location.toLowerCase().includes(selectedCity.toLowerCase()));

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
            Curated Global Destinations
          </span>
          <h1 style={{ fontSize: "2.6rem", fontWeight: "900", margin: "10px 0 16px", letterSpacing: "-0.02em" }}>
            Explore Unforgettable Escapes
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "15px", lineHeight: 1.6 }}>
            Select your dream getaway to discover verified 5-star properties, heritage palaces, and coastal sanctuaries.
          </p>
        </div>
      </section>

      {/* Featured Cities Cards Grid */}
      <section style={{ maxWidth: "1280px", margin: "40px auto 60px", padding: "0 24px" }}>
        <h2 style={{ fontSize: "1.5rem", fontWeight: "800", marginBottom: "24px" }}>
          Featured Holiday Destinations
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "24px",
          }}
        >
          {DESTINATION_CARDS.map((dest) => {
            const count = hotels.filter((h) => h.location.toLowerCase().includes(dest.city.toLowerCase())).length;
            const isSelected = selectedCity === dest.city;

            return (
              <div
                key={dest.city}
                onClick={() => setSelectedCity(isSelected ? "All" : dest.city)}
                style={{
                  position: "relative",
                  height: "280px",
                  borderRadius: "16px",
                  overflow: "hidden",
                  cursor: "pointer",
                  border: isSelected ? "2px solid #f59e0b" : "1px solid rgba(255, 255, 255, 0.1)",
                  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 16px 36px rgba(0, 0, 0, 0.7)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 10px 30px rgba(0, 0, 0, 0.5)";
                }}
              >
                <img
                  src={dest.image}
                  alt={dest.city}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    filter: "brightness(0.75)",
                  }}
                />

                {/* Card Overlay Text */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%)",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: "20px",
                        backgroundColor: "rgba(0, 0, 0, 0.6)",
                        backdropFilter: "blur(6px)",
                        fontSize: "12px",
                        fontWeight: "700",
                        color: "#fbbf24",
                        border: "1px solid rgba(255, 255, 255, 0.15)",
                      }}
                    >
                      {count > 0 ? `${count} Verified Stays` : "Curated Selection"}
                    </span>

                    {isSelected && (
                      <span
                        style={{
                          padding: "4px 10px",
                          borderRadius: "20px",
                          backgroundColor: "#f59e0b",
                          fontSize: "11px",
                          fontWeight: "800",
                          color: "#000",
                        }}
                      >
                        ✓ Selected
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 style={{ fontSize: "1.6rem", fontWeight: "900", margin: "0 0 4px" }}>
                      {dest.city}
                    </h3>
                    <p style={{ fontSize: "13px", color: "#e2e8f0", margin: "0 0 8px", fontWeight: "600" }}>
                      {dest.tagline}
                    </p>
                    <p style={{ fontSize: "12px", color: "var(--text-muted)", margin: 0, lineHeight: 1.4 }}>
                      {dest.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filtered Hotels List Section */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
          <div>
            <h2 style={{ fontSize: "1.5rem", fontWeight: "800", margin: 0 }}>
              {selectedCity === "All" ? "All Luxury Properties" : `Hotels in ${selectedCity}`}
            </h2>
            <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>
              Showing {filteredHotels.length} available accommodations
            </span>
          </div>

          {selectedCity !== "All" && (
            <button
              onClick={() => setSelectedCity("All")}
              style={{
                padding: "6px 14px",
                backgroundColor: "rgba(255, 255, 255, 0.08)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
                color: "#fff",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: "600",
              }}
            >
              Show All Destinations
            </button>
          )}
        </div>

        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>Loading hotels...</div>
        ) : filteredHotels.length === 0 ? (
          <div
            style={{
              padding: "40px",
              textAlign: "center",
              backgroundColor: "var(--bg-card)",
              borderRadius: "12px",
              border: "1px solid var(--border-color)",
            }}
          >
            <p style={{ margin: "0 0 8px", fontSize: "16px", fontWeight: "700" }}>
              No hotels listed under {selectedCity} yet.
            </p>
            <button
              onClick={() => setSelectedCity("All")}
              style={{
                marginTop: "12px",
                padding: "8px 18px",
                backgroundColor: "var(--primary)",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "700",
              }}
            >
              Browse All Stays
            </button>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: "24px",
            }}
          >
            {filteredHotels.map((h) => (
              <div
                key={h.id}
                style={{
                  backgroundColor: "#161922",
                  borderRadius: "14px",
                  overflow: "hidden",
                  border: "1px solid #282d3d",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
                }}
              >
                <div style={{ height: "200px", overflow: "hidden", position: "relative" }}>
                  <img src={h.image} alt={h.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  <div
                    style={{
                      position: "absolute",
                      top: "12px",
                      right: "12px",
                      backgroundColor: "rgba(10, 12, 18, 0.85)",
                      padding: "4px 8px",
                      borderRadius: "12px",
                      fontSize: "12px",
                      fontWeight: "700",
                      color: "#fbbf24",
                    }}
                  >
                    ★ {h.rating}
                  </div>
                </div>

                <div style={{ padding: "20px", display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "space-between" }}>
                  <div>
                    <div style={{ fontSize: "12px", color: "#f59e0b", fontWeight: "700", marginBottom: "4px" }}>
                      📍 {h.location}
                    </div>
                    <h3 style={{ fontSize: "1.2rem", fontWeight: "800", margin: "0 0 10px" }}>{h.name}</h3>
                    <p style={{ fontSize: "13px", color: "var(--text-muted)", margin: "0 0 16px", lineHeight: 1.5 }}>
                      {h.description ? h.description.substring(0, 100) + "..." : "Luxury stay with curated comfort."}
                    </p>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: "14px" }}>
                    <div>
                      <span style={{ fontSize: "1.3rem", fontWeight: "800", color: "#fff" }}>
                        ₹{(h.price_per_night || h.price || 0).toLocaleString("en-IN")}
                      </span>
                      <span style={{ fontSize: "12px", color: "var(--text-dim)" }}> / night</span>
                    </div>

                    <button
                      onClick={() => navigate(`/hotels/${h.id}`)}
                      style={{
                        padding: "8px 18px",
                        backgroundColor: "#ffffff",
                        color: "#000",
                        border: "none",
                        borderRadius: "20px",
                        fontSize: "13px",
                        fontWeight: "700",
                        cursor: "pointer",
                      }}
                    >
                      View Stay →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
