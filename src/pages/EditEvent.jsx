/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: pages/EditEvent.jsx
  Description: Allows the owner of an event to edit event information
  and add an update comment for the audit history.
*/

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEventById, updateEvent } from "../services/eventService";
import { getCurrentUserId, isOwner } from "../utils/eventHelpers";

export default function EditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentUserId = getCurrentUserId();

  // Event form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [capacity, setCapacity] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState("active");
  const [changeComment, setChangeComment] = useState("");

  /*
    Load the selected event and confirm that the current user is the owner.
  */
  useEffect(() => {
    const loadEvent = async () => {
      try {
        const res = await getEventById(id);
        const event = res.data;

        if (!isOwner(event, currentUserId)) {
          alert("You are not authorized to edit this event");
          navigate("/events");
          return;
        }

        setTitle(event.title || "");
        setDescription(event.description || "");
        setCategory(event.category || "");
        setLocation(event.location || "");
        setEventDate(
          event.eventDate
            ? new Date(event.eventDate).toISOString().split("T")[0]
            : ""
        );
        setCapacity(event.capacity || "");
        setPrice(event.price || "");
        setStatus(event.status || "active");
      } catch (error) {
        console.error(error);
        alert(error.response?.data?.message || "Failed to load event");
      }
    };

    loadEvent();
  }, [id, navigate, currentUserId]);

  /*
    handleUpdate()
    Sends updated event data and a required history comment to the backend.
  */
  const handleUpdate = async () => {
    if (!changeComment.trim()) {
      alert("Please enter an update comment");
      return;
    }

    try {
      await updateEvent(id, {
        title,
        description,
        category,
        location,
        eventDate,
        capacity: Number(capacity),
        price: Number(price),
        status,
        changeComment: changeComment.trim(),
      });

      alert("Event updated successfully");
      navigate(`/events/${id}`);
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="page">
      <div className="form-box">
        <h2>Edit Event</h2>

        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input
          type="date"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
        />

        <input
          type="number"
          placeholder="Capacity"
          value={capacity}
          min="0"
          onChange={(e) => setCapacity(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          value={price}
          min="0"
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* Event status selection */}
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="active">Active</option>
          <option value="closed">Closed</option>
          <option value="cancelled">Cancelled</option>
        </select>

        {/* History comment */}
        <textarea
          placeholder="Update comment (required for history log)"
          value={changeComment}
          onChange={(e) => setChangeComment(e.target.value)}
        />

        <button onClick={handleUpdate} className="submit-btn">
          Update Event
        </button>
      </div>
    </div>
  );
}