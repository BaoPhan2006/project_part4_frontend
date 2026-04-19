/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: pages/AddEvent.jsx
  Description: Allows an authenticated user to create a new event.
*/

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createEvent } from "../services/eventService";

export default function AddEvent() {
  // Event form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [capacity, setCapacity] = useState("");
  const [price, setPrice] = useState("");

  const navigate = useNavigate();

  /*
    handleSubmit()
    Sends new event data to the backend and redirects to the events page.
  */
  const handleSubmit = async () => {
    try {
      await createEvent({
        title,
        description,
        category,
        location,
        eventDate,
        capacity: Number(capacity),
        price: Number(price),
      });

      alert("Event created successfully");
      navigate("/events");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Create failed");
    }
  };

  return (
    <div className="page">
      <div className="form-box">
        <h2>Add Event</h2>

        {/* Event title */}
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Event description */}
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Event category */}
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        {/* Event location */}
        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        {/* Event date */}
        <input
          type="date"
          value={eventDate}
          onChange={(e) => setEventDate(e.target.value)}
        />

        {/* Event capacity */}
        <input
          type="number"
          placeholder="Capacity"
          value={capacity}
          min="0"
          onChange={(e) => setCapacity(e.target.value)}
        />

        {/* Event price */}
        <input
          type="number"
          placeholder="Price"
          value={price}
          min="0"
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* Submit button */}
        <button onClick={handleSubmit} className="submit-btn">
          Add Event
        </button>
      </div>
    </div>
  );
}