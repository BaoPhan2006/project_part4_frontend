/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: pages/EventDetail.jsx
  Description: Displays a single event in detail, including event history,
  and allows the owner to cancel the event.
*/

import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { cancelEvent, getEventById } from "../services/eventService";
import {
  formatDateTime,
  getCurrentUserId,
  isOwner,
} from "../utils/eventHelpers";

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Page state
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelComment, setCancelComment] = useState("");

  const currentUserId = getCurrentUserId();

  /*
    Determine whether the current visitor is authenticated.
    Authenticated users can view the event history section.
  */
  const storedUser = localStorage.getItem("user");
  const isAuthenticated = useMemo(() => {
    if (!storedUser) {
      return false;
    }

    try {
      const parsed = JSON.parse(storedUser);
      return !!parsed?.token;
    } catch (error) {
      return false;
    }
  }, [storedUser]);

  /*
    Load the selected event details from the backend.
  */
  useEffect(() => {
    const loadEvent = async () => {
      try {
        const res = await getEventById(id);
        setEvent(res.data);
      } catch (error) {
        console.error(error);
        alert(error.response?.data?.message || "Failed to load event details");
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id]);

  /*
    handleCancel()
    Cancels the event by changing its status instead of deleting it.
  */
  const handleCancel = async () => {
    const confirmed = window.confirm("Are you sure you want to cancel this event?");

    if (!confirmed) {
      return;
    }

    if (!cancelComment.trim()) {
      alert("Please enter a cancellation reason");
      return;
    }

    try {
      await cancelEvent(id, cancelComment.trim());
      alert("Event cancelled successfully");
      navigate("/events");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Cancel failed");
    }
  };

  if (loading) {
    return (
      <div className="page">
        <p>Loading event details...</p>
      </div>
    );
  }

  if (!event) {
    return (
      <div className="page">
        <p>Event not found.</p>
      </div>
    );
  }

  const canManage = isOwner(event, currentUserId);
  const historyList = Array.isArray(event.history)
    ? [...event.history].reverse()
    : [];

  return (
    <div className="detail-page">
      <div className="detail-card">
        <div className="detail-header">
          <div>
            <p className="detail-badge">Event Detail</p>
            <h2>{event.title}</h2>
          </div>
          <p className={`status-pill status-${event.status}`}>{event.status}</p>
        </div>

        {/* Event information grid */}
        <div className="detail-grid">
          <div>
            <strong>Description</strong>
            <p>{event.description}</p>
          </div>
          <div>
            <strong>Category</strong>
            <p>{event.category}</p>
          </div>
          <div>
            <strong>Location</strong>
            <p>{event.location}</p>
          </div>
          <div>
            <strong>Event Date</strong>
            <p>{formatDateTime(event.eventDate)}</p>
          </div>
          <div>
            <strong>Capacity</strong>
            <p>{event.capacity}</p>
          </div>
          <div>
            <strong>Price</strong>
            <p>${event.price}</p>
          </div>
          <div>
            <strong>Created By</strong>
            <p>
              {event.createdBy?.fullName || "Unknown"} (
              {event.createdBy?.email || "No email"})
            </p>
          </div>
          <div>
            <strong>Status</strong>
            <p>{event.status}</p>
          </div>
          <div>
            <strong>Created At</strong>
            <p>{formatDateTime(event.createdAt)}</p>
          </div>
          <div>
            <strong>Updated At</strong>
            <p>{formatDateTime(event.updatedAt)}</p>
          </div>
        </div>

        {/* Cancellation input for event owner */}
        {canManage && event.status !== "cancelled" && (
          <div style={{ marginTop: "20px" }}>
            <strong style={{ display: "block", marginBottom: "8px", color: "#1e3a8a" }}>
              Cancellation Reason
            </strong>
            <textarea
              style={{
                width: "100%",
                minHeight: "100px",
                padding: "12px 14px",
                border: "1px solid #cfd8e3",
                borderRadius: "10px",
                marginTop: "8px",
                resize: "none",
                background: "#f9fbff",
              }}
              placeholder="Enter a reason before cancelling this event"
              value={cancelComment}
              onChange={(e) => setCancelComment(e.target.value)}
            />
          </div>
        )}

        {/* Authenticated users can view the event history */}
        {isAuthenticated && (
          <div style={{ marginTop: "28px" }}>
            <h3 style={{ color: "#1e3a8a", marginBottom: "14px" }}>Event History</h3>

            {historyList.length === 0 ? (
              <p className="empty-text">No history available.</p>
            ) : (
              <div style={{ display: "grid", gap: "12px" }}>
                {historyList.map((item) => (
                  <div
                    key={item._id}
                    style={{
                      background: "#f8fbff",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      padding: "14px",
                    }}
                  >
                    <p style={{ marginBottom: "6px" }}>
                      <strong>Action:</strong> {item.actionType}
                    </p>
                    <p style={{ marginBottom: "6px" }}>
                      <strong>By:</strong>{" "}
                      {item.actionBy?.fullName || item.actionByName || "Unknown User"}
                    </p>
                    <p style={{ marginBottom: "6px" }}>
                      <strong>Date:</strong> {formatDateTime(item.actionDate)}
                    </p>
                    <p style={{ marginBottom: "0" }}>
                      <strong>Comment:</strong> {item.comment}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Action buttons */}
        <div className="detail-actions">
          <Link to="/events" className="secondary-btn">
            Back to Events
          </Link>

          {canManage && (
            <>
              <Link to={`/edit/${event._id}`} className="edit-btn">
                Edit
              </Link>

              {event.status !== "cancelled" && (
                <button onClick={handleCancel} className="delete-btn">
                  Cancel Event
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}