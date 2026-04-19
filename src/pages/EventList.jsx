/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: pages/EventList.jsx
  Description: Displays the public list of active events and
  shows edit options for event owners.
*/

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEvents } from "../services/eventService";
import { getCurrentUserId, formatDateTime, isOwner } from "../utils/eventHelpers";

export default function EventList() {
  const [events, setEvents] = useState([]);
  const currentUserId = getCurrentUserId();

  /*
    loadEvents()
    Retrieves the public list of active events from the backend.
  */
  const loadEvents = async () => {
    try {
      const res = await getEvents();
      setEvents(res.data);
    } catch (error) {
      console.error(error);
      alert("Failed to load events");
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  return (
    <div className="events-container">
      <h2 className="events-title">Event List</h2>

      {events.length === 0 ? (
        <p className="empty-text">No events found</p>
      ) : (
        <div className="event-grid">
          {events.map((event) => {
            const canManage = isOwner(event, currentUserId);

            return (
              <div key={event._id} className="event-card">
                <h3>{event.title}</h3>
                <p><strong>Description:</strong> {event.description}</p>
                <p><strong>Category:</strong> {event.category}</p>
                <p><strong>Location:</strong> {event.location}</p>
                <p><strong>Date:</strong> {formatDateTime(event.eventDate)}</p>
                <p><strong>Capacity:</strong> {event.capacity}</p>
                <p><strong>Price:</strong> ${event.price}</p>
                <p><strong>Status:</strong> {event.status}</p>
                <p><strong>Created At:</strong> {formatDateTime(event.createdAt)}</p>
                <p><strong>Updated At:</strong> {formatDateTime(event.updatedAt)}</p>
                <p>
                  <strong>Created By:</strong> {event.createdBy?.fullName || "Unknown"}
                </p>

                {/* Card action buttons */}
                <div className="event-actions">
                  <Link to={`/events/${event._id}`} className="view-btn">
                    View Details
                  </Link>

                  {canManage && (
                    <Link to={`/edit/${event._id}`} className="edit-btn">
                      Edit
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}