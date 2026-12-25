import React, { useState, useEffect } from "react";
import { fetchAdminUsers, updateAdminUserRole } from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [msg, setMsg] = useState(null);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await fetchAdminUsers({ search: search || undefined });
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to load users", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [search]);

  const toggleRole = async (targetUser) => {
    if (targetUser.id === currentUser?.id) {
      alert("You cannot change your own admin role.");
      return;
    }

    const newRole = targetUser.role === "admin" ? "customer" : "admin";
    const confirmText =
      newRole === "admin"
        ? `Promote "${targetUser.name}" to Administrator? They will have full access to manage hotels and bookings.`
        : `Demote "${targetUser.name}" to Customer?`;

    if (window.confirm(confirmText)) {
      try {
        setUpdatingId(targetUser.id);
        await updateAdminUserRole(targetUser.id, newRole);
        setMsg(`User ${targetUser.name} is now a ${newRole}!`);
        loadUsers();
        setTimeout(() => setMsg(null), 3500);
      } catch (err) {
        alert("Failed to update user role.");
      } finally {
        setUpdatingId(null);
      }
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
        <div>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "800", margin: "0 0 6px", letterSpacing: "-0.02em" }}>
            Users & Roles Management
          </h1>
          <p style={{ margin: 0, color: "var(--text-muted)", fontSize: "14px" }}>
            View customer accounts and manage administrative privileges.
          </p>
        </div>

        <button
          onClick={loadUsers}
          style={{
            padding: "8px 16px",
            backgroundColor: "var(--bg-card)",
            color: "var(--text-main)",
            border: "1px solid var(--border-color)",
            borderRadius: "var(--radius-sm)",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          ↻ Refresh Users
        </button>
      </div>

      {/* Success Message */}
      {msg && (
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
          ✓ {msg}
        </div>
      )}

      {/* Search */}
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
          placeholder="🔍 Search user by name or email..."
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
      </div>

      {/* Users Table */}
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
            Loading user list...
          </div>
        ) : users.length === 0 ? (
          <div style={{ padding: "40px", textAlign: "center", color: "var(--text-muted)" }}>
            No users match your search.
          </div>
        ) : (
          <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "14px" }}>
            <thead>
              <tr style={{ backgroundColor: "rgba(255, 255, 255, 0.03)", borderBottom: "1px solid var(--border-color)" }}>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>User</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>Email Address</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>Role</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>Total Bookings</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600" }}>Joined Date</th>
                <th style={{ padding: "14px 20px", color: "var(--text-dim)", fontWeight: "600", textAlign: "right" }}>Role Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
                  style={{
                    borderBottom: "1px solid var(--border-color)",
                    transition: "background-color 0.15s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.02)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <td style={{ padding: "14px 20px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div
                        style={{
                          width: "32px",
                          height: "32px",
                          borderRadius: "50%",
                          backgroundColor: u.role === "admin" ? "#8b5cf6" : "#3b82f6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: "700",
                          color: "#fff",
                          fontSize: "13px",
                        }}
                      >
                        {u.name?.charAt(0)?.toUpperCase() || "U"}
                      </div>
                      <div>
                        <div style={{ fontWeight: "700", color: "#fff" }}>
                          {u.name} {u.id === currentUser?.id && <span style={{ fontSize: "11px", color: "var(--text-dim)" }}>(You)</span>}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "14px 20px", color: "var(--text-muted)" }}>
                    {u.email}
                  </td>
                  <td style={{ padding: "14px 20px" }}>
                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: "12px",
                        fontSize: "11px",
                        fontWeight: "800",
                        textTransform: "uppercase",
                        backgroundColor:
                          u.role === "admin" ? "rgba(139, 92, 246, 0.2)" : "rgba(255, 255, 255, 0.06)",
                        color: u.role === "admin" ? "#c084fc" : "var(--text-muted)",
                        border:
                          u.role === "admin"
                            ? "1px solid rgba(139, 92, 246, 0.4)"
                            : "1px solid var(--border-color)",
                      }}
                    >
                      {u.role || "customer"}
                    </span>
                  </td>
                  <td style={{ padding: "14px 20px", color: "#34d399", fontWeight: "700" }}>
                    {u.bookings_count || 0} reservations
                  </td>
                  <td style={{ padding: "14px 20px", color: "var(--text-dim)", fontSize: "13px" }}>
                    {new Date(u.created_at || Date.now()).toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </td>
                  <td style={{ padding: "14px 20px", textAlign: "right" }}>
                    {u.id !== currentUser?.id && (
                      <button
                        onClick={() => toggleRole(u)}
                        disabled={updatingId === u.id}
                        style={{
                          padding: "6px 12px",
                          backgroundColor:
                            u.role === "admin" ? "rgba(239, 68, 68, 0.12)" : "rgba(139, 92, 246, 0.15)",
                          color: u.role === "admin" ? "var(--danger)" : "#c084fc",
                          border:
                            u.role === "admin"
                              ? "1px solid rgba(239, 68, 68, 0.3)"
                              : "1px solid rgba(139, 92, 246, 0.4)",
                          borderRadius: "var(--radius-sm)",
                          cursor: "pointer",
                          fontSize: "12px",
                          fontWeight: "600",
                        }}
                      >
                        {u.role === "admin" ? "Demote to Customer" : "Promote to Admin"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
