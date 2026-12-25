import React, { createContext, useState, useEffect } from "react";
import { loginUser, registerUser } from "../services/api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem("hotel_user");
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [token, setToken] = useState(() => localStorage.getItem("jwt_token") || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem("hotel_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("hotel_user");
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem("jwt_token", token);
    } else {
      localStorage.removeItem("jwt_token");
    }
  }, [token]);

  const login = async (credentials) => {
    setLoading(true);
    try {
      const res = await loginUser(credentials);
      const authToken = res.data.token || res.data.access_token || "sample_token_" + Date.now();
      const userData = res.data.user || { name: credentials.email.split("@")[0], email: credentials.email };
      
      setToken(authToken);
      setUser(userData);
      return { success: true, user: userData };
    } catch (err) {
      let msg = "Invalid email or password. Please try again.";
      if (!err.response) {
        msg = "Cannot connect to backend server (http://127.0.0.1:8000). Make sure it is running.";
      } else if (err.response.data?.error) {
        msg = err.response.data.error;
      } else if (err.response.data?.message) {
        msg = err.response.data.message;
      }
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    setLoading(true);
    try {
      const res = await registerUser(userData);
      return {
        success: true,
        message: res.data.message || "Account created successfully! Please log in.",
      };
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.message || "Registration failed. Please try again.";
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("hotel_user");
    localStorage.removeItem("jwt_token");
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export { useAuth } from "./useAuth";
export default AuthProvider;
