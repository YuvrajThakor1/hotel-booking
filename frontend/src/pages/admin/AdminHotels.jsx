import React, { useState, useEffect } from "react";
import { fetchAdminHotels, createAdminHotel, updateAdminHotel, deleteAdminHotel } from "../../services/api";

const DEFAULT_AMENITIES_OPTIONS = [
  "Free Wi-Fi",
  "Swimming Pool",
  "Spa & Wellness",
  "Fine Dining Restaurant",
  "Fitness Center",
  "Beachfront Access",
  "Valet Parking",
  "24/7 Room Service",
  "Airport Shuttle",
  "Bar & Lounge",
  "Mountain View",
  "Private Balcony",
];

export default function AdminHotels() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState(null);
  const [successMsg, setSuccessMsg] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    description: "",
    price_per_night: "",
    rating: "4.5",
    reviews: "0",
    image: "",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Spa & Wellness"],
  });

  const loadHotels = async () => {
    try {
      setLoading(true);
      const res = await fetchAdminHotels({ search });
      setHotels(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHotels();
  }, [search]);

  const openCreateModal = () => {
    setEditingHotel(null);
    setFormData({
      name: "",
      location: "",
      description: "",
      price_per_night: "",
      rating: "4.8",
      reviews: "120",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      amenities: ["Free Wi-Fi", "Swimming Pool", "Spa & Wellness", "Fine Dining Restaurant"],
    });
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (hotel) => {
    setEditingHotel(hotel);
    setFormData({
      name: hotel.name,
      location: hotel.location,
      description: hotel.description,
      price_per_night: hotel.price_per_night,
      rating: hotel.rating,
      reviews: hotel.reviews || 0,
      image: hotel.image,
      amenities: Array.isArray(hotel.amenities) ? hotel.amenities : [],
    });
    setFormError(null);
    setModalOpen(true);
  };

  const handleAmenityToggle = (amenity) => {
    setFormData((prev) => {
      const exists = prev.amenities.includes(amenity);
      return {
        ...prev,
        amenities: exists
          ? prev.amenities.filter((a) => a !== amenity)
          : [...prev.amenities, amenity],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);

    try {
      if (editingHotel) {
        await updateAdminHotel(editingHotel.id, formData);
        setSuccessMsg("Hotel updated successfully!");
      } else {
        await createAdminHotel(formData);
        setSuccessMsg("New hotel created successfully!");
      }
      setModalOpen(false);
      loadHotels();
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err) {
      setFormError(err.response?.data?.error || "Error saving hotel. Check all fields.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (hotel) => {
    if (window.confirm(`Are you sure you want to delete "${hotel.name}"? This cannot be undone.`)) {
      try {
        await deleteAdminHotel(hotel.id);
        setSuccessMsg("Hotel deleted successfully");
        loadHotels();
        setTimeout(() => setSuccessMsg(null), 4000);
      } catch (err) {
        alert("Failed to delete hotel");
      }
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "800", margin: "0 0 6px", letterSpacing: "-0.02em" }}>
            Hotels Management
          </h1>
          <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "14px" }}>
            Add, update, or remove luxury properties from your catalog.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          style={{
            padding: "10px 20px",
            backgroundColor: "var(--primary)",
            color: "#fff",
            border: "none",
            borderRadius: "var(--radius-sm)",
            cursor: "pointer",
            fontSize: "14px",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            boxShadow: "0 2px 12px rgba(59, 130, 246, 0.4)",
          }}
        >
          <span>+</span> Add New Hotel
        </button>
      </div>

      {/* Success Notification */}
      {successMsg && (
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
          ✓ {successMsg}
        </div>
      )}

      {/* Search Bar */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          backgroundColor: "var(--bg-card)",
          padding: "14px 18px",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--border-color)",
        }}
      >
        <input
          type="text"
          placeholder="🔍 Search hotel name, destination or city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: 1,
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            border: "1px solid var(--border-color)",
            padding: "10px 14px",
            borderRadius: "var(--radius-sm)",
            color: "#fff",
            fontSize: "14px",
          }}
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            style={{
              padding: "0 14px",
              backgroundColor: "transparent",
              border: "1px solid var(--border-color)",
              color: "var(--text-muted)",
              borderRadius: "var(--radius-sm)",
              cursor: "pointer",
            }}
          >
            Clear
          </button>
        )}
      </div>

      {/* Hotels Table */}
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
            Loading hotels...
          </div>
        ) : hotels.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: "var(--text-muted)" }}>
            No hotels match your search criteria.
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "14px" }}>
            <thead>
              <tr style={{ backgroundColor: "rgba(255, 255, 255, 0.03)", borderBottom: "1px solid var(--border-color)" }}>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>Property</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>Location</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>Base Price / Night</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>Rating</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>Total Bookings</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600", textAlign: "right" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {hotels.map((h) => (
                <tr
                  key={h.id}
                  style={{
                    borderBottom: "1px solid var(--border-color)",
                    transition: "background-color 0.15s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <td style={{ padding: "14px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <img
                        src={h.image}
                        alt={h.name}
                        style={{
                          width: "50px",
                          height: "40px",
                          objectFit: "cover",
                          borderRadius: "6px",
                          border: "1px solid var(--border-color)",
                        }}
                      />
                      <div>
                        <div style={{ fontWeight: "700", color: "#fff" }}>{h.name}</div>
                        <span style={{ fontSize: "11px", color: "var(--text-dim)" }}>
                          {h.amenities?.length || 0} amenities listed
                        </span>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "14px 20px", color: "var(--text-muted)" }}>
                    📍 {h.location}
                  </td>
                  <td style={{ padding: "14px 20px", fontWeight: "700", color: "#34d399" }}>
                    ₹{h.price_per_night?.toLocaleString("en-IN")}
                  </td>
                  <td style={{ padding: "14px 20px" }}>
                    <span
                      style={{
                        padding: "3px 8px",
                        backgroundColor: "rgba(245, 158, 11, 0.15)",
                        color: "#fbbf24",
                        borderRadius: "12px",
                        fontWeight: "700",
                        fontSize: "12px",
                      }}
                    >
                      ⭐ {h.rating} ({h.reviews || 0})
                    </span>
                  </td>
                  <td style={{ padding: "14px 20px", color: "#a78bfa", fontWeight: "700" }}>
                    {h.bookings_count || 0} stays
                  </td>
                  <td style={{ padding: "14px 20px", textAlign: "right" }}>
                    <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
                      <button
                        onClick={() => openEditModal(h)}
                        style={{
                          padding: "6px 12px",
                          backgroundColor: "rgba(59, 130, 246, 0.12)",
                          color: "var(--primary)",
                          border: "1px solid rgba(59, 130, 246, 0.3)",
                          borderRadius: "var(--radius-sm)",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600",
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(h)}
                        style={{
                          padding: "6px 12px",
                          backgroundColor: "rgba(239, 68, 68, 0.12)",
                          color: "var(--danger)",
                          border: "1px solid rgba(239, 68, 68, 0.3)",
                          borderRadius: "var(--radius-sm)",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600",
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add / Edit Hotel Modal */}
      {modalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.75)",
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
              backgroundColor: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "var(--radius-lg)",
              width: "100%",
              maxWidth: "680px",
              maxHeight: "90vh",
              overflowY: "auto",
              padding: "28px",
              boxShadow: "0 20px 40px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
              <h2 style={{ margin: 0, fontSize: "1.35rem", fontWeight: "800" }}>
                {editingHotel ? "✏️ Edit Hotel Property" : "🏨 Add New Hotel Property"}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--text-muted)",
                  fontSize: "20px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            {formError && (
              <div
                style={{
                  padding: "10px 14px",
                  backgroundColor: "rgba(239, 68, 68, 0.15)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  color: "#f87171",
                  borderRadius: "var(--radius-sm)",
                  marginBottom: "16px",
                  fontSize: "13px",
                }}
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "var(--text-muted)" }}>
                  Hotel Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. The Taj Mahal Palace"
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-sm)",
                    color: "#fff",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "var(--text-muted)" }}>
                    Location / City *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="e.g. Mumbai, Maharashtra"
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-sm)",
                      color: "#fff",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "var(--text-muted)" }}>
                    Price Per Night (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={formData.price_per_night}
                    onChange={(e) => setFormData({ ...formData, price_per_night: e.target.value })}
                    placeholder="e.g. 18500"
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-sm)",
                      color: "#fff",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "var(--text-muted)" }}>
                    Star Rating (0 to 5)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formData.rating}
                    onChange={(e) => setFormData({ ...formData, rating: e.target.value })}
                    placeholder="e.g. 4.9"
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-sm)",
                      color: "#fff",
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "var(--text-muted)" }}>
                    Review Count
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={formData.reviews}
                    onChange={(e) => setFormData({ ...formData, reviews: e.target.value })}
                    placeholder="e.g. 340"
                    style={{
                      width: "100%",
                      padding: "10px 14px",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid var(--border-color)",
                      borderRadius: "var(--radius-sm)",
                      color: "#fff",
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "var(--text-muted)" }}>
                  Image URL *
                </label>
                <input
                  type="url"
                  required
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-sm)",
                    color: "#fff",
                    boxSizing: "border-box",
                  }}
                />
                {formData.image && (
                  <div style={{ marginTop: "8px" }}>
                    <img
                      src={formData.image}
                      alt="Preview"
                      style={{ height: "90px", width: "100%", objectFit: "cover", borderRadius: "6px" }}
                      onError={(e) => (e.target.style.display = "none")}
                    />
                  </div>
                )}
              </div>

              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "6px", color: "var(--text-muted)" }}>
                  Description *
                </label>
                <textarea
                  required
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe property highlights, views, and luxury experience..."
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "var(--radius-sm)",
                    color: "#fff",
                    boxSizing: "border-box",
                    resize: "vertical",
                  }}
                />
              </div>

              {/* Amenities Selector */}
              <div>
                <label style={{ display: "block", fontSize: "12px", fontWeight: "700", marginBottom: "8px", color: "var(--text-muted)" }}>
                  Select Amenities
                </label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {DEFAULT_AMENITIES_OPTIONS.map((am) => {
                    const active = formData.amenities.includes(am);
                    return (
                      <button
                        type="button"
                        key={am}
                        onClick={() => handleAmenityToggle(am)}
                        style={{
                          padding: "6px 12px",
                          borderRadius: "16px",
                          fontSize: "12px",
                          fontWeight: "600",
                          cursor: "pointer",
                          backgroundColor: active ? "rgba(59, 130, 246, 0.25)" : "rgba(255, 255, 255, 0.05)",
                          color: active ? "var(--primary)" : "var(--text-muted)",
                          border: active ? "1px solid rgba(59, 130, 246, 0.4)" : "1px solid var(--border-color)",
                          transition: "all 0.15s ease",
                        }}
                      >
                        {active ? "✓ " : "+ "} {am}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modal Action Buttons */}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px", marginTop: "12px" }}>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  style={{
                    padding: "10px 18px",
                    backgroundColor: "transparent",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-muted)",
                    borderRadius: "var(--radius-sm)",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    padding: "10px 24px",
                    backgroundColor: "var(--primary)",
                    color: "#fff",
                    border: "none",
                    borderRadius: "var(--radius-sm)",
                    cursor: saving ? "not-allowed" : "pointer",
                    fontWeight: "700",
                    boxShadow: "0 2px 10px rgba(59, 130, 246, 0.4)",
                  }}
                >
                  {saving ? "Saving Property..." : editingHotel ? "Update Property" : "Create Property"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
