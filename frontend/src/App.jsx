import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import MyBookingsPage from "./pages/MyBookingsPage";
import HotelDetailPage from "./pages/HotelDetailPage";
import DestinationsPage from "./pages/DestinationsPage";
import OffersPage from "./pages/OffersPage";

// Admin Pages
import AdminRoute from "./components/AdminRoute";
import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminHotels from "./pages/admin/AdminHotels";
import AdminBookings from "./pages/admin/AdminBookings";
import AdminUsers from "./pages/admin/AdminUsers";

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--bg-dark)",
        color: "var(--text-main)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Navbar />

      <main style={{ flex: "1 0 auto" }}>
        <Routes>
          {/* Public & Customer Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/bookings" element={<MyBookingsPage />} />
          <Route path="/hotels/:id" element={<HotelDetailPage />} />

          {/* Protected Admin Routes */}
          <Route element={<AdminRoute />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="hotels" element={<AdminHotels />} />
              <Route path="bookings" element={<AdminBookings />} />
              <Route path="users" element={<AdminUsers />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border-color)",
          padding: "24px 40px",
          textAlign: "center",
          color: "var(--text-dim)",
          fontSize: "13px",
          backgroundColor: "rgba(15, 17, 23, 0.95)",
        }}
      >
        <p style={{ margin: 0 }}>
          © {new Date().getFullYear()} LuxeStay Hotel Booking. Powered by React + Laravel.
        </p>
      </footer>
    </div>
  );
}