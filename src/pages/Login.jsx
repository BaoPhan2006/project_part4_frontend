/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: pages/Login.jsx
  Description: Allows an existing user to log in and access protected features.
*/

import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { isLoggedIn, login } from "../services/authService";

export default function Login() {
  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // UI state
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  /*
    If the user is already logged in, redirect them to the events page.
  */
  useEffect(() => {
    if (isLoggedIn()) {
      navigate("/events");
    }
  }, [navigate]);

  /*
    handleLogin()
    Validates the form, sends login data to the backend,
    and redirects the user after successful authentication.
  */
  const handleLogin = async () => {
    setErrorMessage("");

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please enter email and password");
      return;
    }

    try {
      setLoading(true);

      await login({
        email: email.trim(),
        password,
      });

      alert("Login successful");
      navigate("/events");
    } catch (error) {
      console.error(error);
      setErrorMessage(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="auth-box">
        <h2>Login</h2>

        {/* Error message area */}
        {errorMessage && <p className="form-error">{errorMessage}</p>}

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
          onClick={handleLogin}
          className="submit-btn"
          disabled={loading}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        {/* Divider */}
        <div className="auth-divider">
          <span>OR</span>
        </div>

        {/* Signup section */}
        <p className="auth-switch-text">
          Don’t have an account?{" "}
          <Link to="/register" className="auth-switch-link">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}