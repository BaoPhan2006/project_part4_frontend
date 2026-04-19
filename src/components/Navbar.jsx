/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: components/Navbar.jsx
  Description: Displays the main navigation bar and shows different links
  depending on whether the user is logged in or not.
*/

import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  const navigate = useNavigate();

  // Read saved login information from localStorage
  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;
  const user = parsedUser?.user || null;

  /*
    handleLogout()
    Clears the saved login session and redirects the user to the login page.
  */
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      {/* Logo section */}
      <div className="logo">
        <img src={logo} alt="logo" />
        <span>EventBookingSystem</span>
      </div>

      {/* Navigation links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>

        {/* Show login/register links for guests */}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {/* Show secure links for authenticated users */}
        {user && (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/add">Add Event</Link>
            <Link to="/profile">Profile</Link>
            <button onClick={handleLogout}>Logout</button>
          </>
        )}
      </div>
    </nav>
  );
}