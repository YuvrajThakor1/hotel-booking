import axios from "axios";

const API = axios.create({
 baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Automatically attach JWT token if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt_token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- Public & Customer Auth ---
export const loginUser = (credentials) => API.post("/login", credentials);
export const registerUser = (userData) => API.post("/register", userData);
export const logoutUser = () => API.post("/logout");
export const fetchCurrentUser = () => API.get("/me");

// --- Public Hotel & Booking APIs ---
export const fetchHotels = (params) => API.get("/hotels", { params });
export const fetchHotelDetails = (id) => API.get(`/hotels/${id}`);
export const createBooking = (bookingData) => API.post("/bookings", bookingData);
export const fetchMyBookings = () => API.get("/bookings");
export const cancelBooking = (bookingId) => API.post(`/bookings/${bookingId}/cancel`);

// --- Admin APIs ---
export const fetchAdminStats = () => API.get("/admin/stats");

export const fetchAdminHotels = (params) => API.get("/admin/hotels", { params });
export const createAdminHotel = (hotelData) => API.post("/admin/hotels", hotelData);
export const updateAdminHotel = (id, hotelData) => API.put(`/admin/hotels/${id}`, hotelData);
export const deleteAdminHotel = (id) => API.delete(`/admin/hotels/${id}`);

export const fetchAdminBookings = (params) => API.get("/admin/bookings", { params });
export const updateAdminBookingStatus = (id, status) => API.put(`/admin/bookings/${id}/status`, { status });

export const fetchAdminUsers = (params) => API.get("/admin/users", { params });
export const updateAdminUserRole = (id, role) => API.put(`/admin/users/${id}/role`, { role });

export default API;
