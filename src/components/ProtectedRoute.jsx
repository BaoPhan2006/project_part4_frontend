/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: components/ProtectedRoute.jsx
  Description: Prevents unauthenticated users from accessing protected pages.
*/

import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  // Read the current user session from localStorage
  const storedUser = localStorage.getItem("user");

  // If there is no saved user session, redirect to login
  if (!storedUser) {
    return <Navigate to="/login" replace />;
  }

  try {
    const parsedUser = JSON.parse(storedUser);

    // If token is missing, user is not properly authenticated
    if (!parsedUser?.token) {
      return <Navigate to="/login" replace />;
    }

    // If token exists, allow access to the protected page
    return children;
  } catch (error) {
    // If stored data is invalid, clear it and redirect to login
    localStorage.removeItem("user");
    return <Navigate to="/login" replace />;
  }
}