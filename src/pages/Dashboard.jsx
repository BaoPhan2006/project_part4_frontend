/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: pages/Dashboard.jsx
  Description: Displays a secure dashboard for authenticated users,
  including event summary cards and a list of the user's own events.
*/

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyEvents } from "../services/eventService";
import { formatDateTime } from "../utils/eventHelpers";

export default function Dashboard() {
  // Summary counts
  const [summary, setSummary] = useState({
    totalEvents: 0,
    activeEvents: 0,
    closedEvents: 0,
    cancelledEvents: 0,
  });

  // Dashboard event list
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Read current user info from localStorage
  const storedUser = localStorage.getItem("user");
  const parsedUser = storedUser ? JSON.parse(storedUser) : null;
  const user = parsedUser?.user || null;

  /*
    Load the logged-in user's dashboard data from the backend.
  */
  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const res = await getMyEvents();
        setSummary(res.data.summary || {});
        setEvents(res.data.events || []);
      } catch (error) {
        console.error(error);
        alert(error.response?.data?.message || "Failed to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="dashboard-container">
          <h2 className="dashboard-title">My Dashboard</h2>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-container">
        {/* Dashboard header */}
        <div className="dashboard-header">
          <div>
            <p className="dashboard-badge">Secure Dashboard</p>
            <h2 className="dashboard-title">Welcome, {user?.fullName || "User"}</h2>
            <p className="dashboard-subtitle">
              Manage your own events and track their current status.
            </p>
          </div>

          <div className="dashboard-top-actions">
            <Link to="/add" className="primary-btn">
              Create Event
            </Link>
          </div>
        </div>

        {/* Summary cards */}
        <div className="dashboard-summary-grid">
          <div className="summary-card">
            <p className="summary-label">Total Events</p>
            <h3>{summary.totalEvents || 0}</h3>
          </div>

          <div className="summary-card">
            <p className="summary-label">Active</p>
            <h3>{summary.activeEvents || 0}</h3>
          </div>

          <div className="summary-card">
            <p className="summary-label">Closed</p>
            <h3>{summary.closedEvents || 0}</h3>
          </div>

          <div className="summary-card">
            <p className="summary-label">Cancelled</p>
            <h3>{summary.cancelledEvents || 0}</h3>
          </div>
        </div>

        {/* My events section */}
        <div className="dashboard-section">
          <div className="section-head">
            <h3>My Events</h3>
            <Link to="/events" className="secondary-btn">
              View Public Events
            </Link>
          </div>

          {events.length === 0 ? (
            <div className="dashboard-empty">
              <p>You have not created any events yet.</p>
              <Link to="/add" className="primary-btn">
                Add Your First Event
              </Link>
            </div>
          ) : (
            <div className="dashboard-event-grid">
              {events.map((event) => (
                <div key={event._id} className="dashboard-event-card">
                  <div className="dashboard-event-top">
                    <h4>{event.title}</h4>
                    <span className={`status-pill status-${event.status}`}>
                      {event.status}
                    </span>
                  </div>

                  <p>
                    <strong>Category:</strong> {event.category}
                  </p>
                  <p>
                    <strong>Location:</strong> {event.location}
                  </p>
                  <p>
                    <strong>Date:</strong> {formatDateTime(event.eventDate)}
                  </p>
                  <p>
                    <strong>Capacity:</strong> {event.capacity}
                  </p>
                  <p>
                    <strong>Price:</strong> ${event.price}
                  </p>
                  <p>
                    <strong>Created:</strong> {formatDateTime(event.createdAt)}
                  </p>

                  {/* Dashboard action buttons */}
                  <div className="event-actions">
                    <Link to={`/events/${event._id}`} className="view-btn">
                      View
                    </Link>
                    <Link to={`/edit/${event._id}`} className="edit-btn">
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}