/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: pages/Home.jsx
  Description: Displays the public homepage of the application with
  a short introduction and a link to view events.
*/

import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      {/* Main homepage heading */}
      <h1>Event Management System</h1>
      <p>Manage your events easily and efficiently.</p>

      {/* Public navigation button */}
      <Link to="/events" className="primary-btn">
        View Events
      </Link>
    </div>
  );
}