/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: pages/Register.jsx
  Description: Allows a new user to create an account for the system.
*/

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isLoggedIn, register } from "../services/authService";

export default function Register() {
  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI state
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  /*
    If a user is already logged in, redirect them away from the register page.
  */
  useEffect(() => {
    if (isLoggedIn()) {
      navigate("/events");
    }
  }, [navigate]);

  /*
    handleRegister()
    Validates the registration form, sends the user data to the backend,
    and redirects to login after successful registration.
  */
  const handleRegister = async () => {
    setErrorMessage("");

    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setErrorMessage("Please fill in all fields");
      return;
    }

    if (password.trim().length < 6) {
      setErrorMessage("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);

      await register({
        fullName: fullName.trim(),
        email: email.trim(),
        password: password.trim(),
      });

      alert("Register successful");
      navigate("/login");
    } catch (error) {
      console.error(error);
      setErrorMessage(error.response?.data?.message || "Register failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="auth-box">
        <h2>Register</h2>

        {/* Error message area */}
        {errorMessage && <p className="form-error">{errorMessage}</p>}

        {/* Full name field */}
        <input
          type="text"
          placeholder="Enter name"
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

        {/* Password field */}
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Submit button */}
        <button
          onClick={handleRegister}
          className="submit-btn"
          disabled={loading}
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </div>
    </div>
  );
}