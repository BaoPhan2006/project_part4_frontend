/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: pages/Profile.jsx
  Description: Allows an authenticated user to view and update
  their profile information.
*/

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, updateProfile } from "../services/authService";

export default function Profile() {
  const navigate = useNavigate();

  // Profile form data
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI state
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  /*
    Load the currently logged-in user's profile from the backend.
  */
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await getProfile();
        setFullName(res.data.fullName || "");
        setEmail(res.data.email || "");
      } catch (error) {
        console.error(error);
        setErrorMessage(error.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  /*
    handleUpdate()
    Validates profile data and sends updates to the backend.
  */
  const handleUpdate = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    if (!fullName.trim() || !email.trim()) {
      setErrorMessage("Full name and email are required");
      return;
    }

    if (password.trim() && password.trim().length < 6) {
      setErrorMessage("Password must be at least 6 characters");
      return;
    }

    try {
      setSaving(true);

      await updateProfile({
        fullName: fullName.trim(),
        email: email.trim(),
        password: password.trim(),
      });

      setPassword("");
      setSuccessMessage("Profile updated successfully");
    } catch (error) {
      console.error(error);
      setErrorMessage(error.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // Loading view
  if (loading) {
    return (
      <div className="page">
        <div className="auth-box">
          <h2>Profile</h2>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="auth-box">
        <h2>My Profile</h2>

        {/* Feedback messages */}
        {errorMessage && <p className="form-error">{errorMessage}</p>}
        {successMessage && <p className="form-success">{successMessage}</p>}

        {/* Full name field */}
        <input
          type="text"
          placeholder="Enter full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        {/* Email field */}
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Optional new password field */}
        <input
          type="password"
          placeholder="Enter new password (optional)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Update button */}
        <button
          onClick={handleUpdate}
          className="submit-btn"
          disabled={saving}
        >
          {saving ? "Saving..." : "Update Profile"}
        </button>

        {/* Back navigation */}
        <button
          onClick={() => navigate("/events")}
          className="secondary-full-btn"
          type="button"
        >
          Back to Events
        </button>
      </div>
    </div>
  );
}