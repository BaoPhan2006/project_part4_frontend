/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: services/eventService.js
  Description: Handles frontend API requests related to events.
*/

import API from "./api";

/*
  getConfig()
  Reads the saved user session from localStorage and returns
  the Authorization header for protected event requests.
*/
const getConfig = () => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    return {};
  }

  try {
    const user = JSON.parse(storedUser);

    return {
      headers: {
        Authorization: `Bearer ${user?.token || ""}`,
      },
    };
  } catch (error) {
    localStorage.removeItem("user");
    return {};
  }
};

/*
  getEvents()
  Retrieves the public list of active events.
*/
export const getEvents = () => API.get("/events");

/*
  getMyEvents()
  Retrieves the logged-in user's own events for the dashboard.
*/
export const getMyEvents = () => API.get("/events/my-events", getConfig());

/*
  getEventById()
  Retrieves a single event by its database ID.
*/
export const getEventById = (id) => API.get(`/events/${id}`);

/*
  createEvent()
  Sends new event data to the backend to create an event.
*/
export const createEvent = (data) => API.post("/events", data, getConfig());

/*
  updateEvent()
  Sends updated event data to the backend for a specific event.
*/
export const updateEvent = (id, data) =>
  API.put(`/events/${id}`, data, getConfig());

/*
  cancelEvent()
  Soft-cancels an event by sending a cancellation reason
  instead of permanently deleting the record.
*/
export const cancelEvent = (id, cancelComment) =>
  API.delete(`/events/${id}`, {
    ...getConfig(),
    data: {
      cancelComment,
    },
  });