/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: utils/eventHelpers.js
  Description: Contains reusable helper functions for event-related frontend logic.
*/

/*
  getCurrentUserId()
  Safely reads the logged-in user's ID from localStorage.
*/
export const getCurrentUserId = () => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    return null;
  }

  try {
    const parsedUser = JSON.parse(storedUser);
    return parsedUser?.user?.id || null;
  } catch (error) {
    return null;
  }
};

/*
  isOwner()
  Checks whether the current logged-in user is the owner of the event.
*/
export const isOwner = (event, currentUserId) => {
  if (!event || !currentUserId) {
    return false;
  }

  const createdById =
    typeof event.createdBy === "string" ? event.createdBy : event.createdBy?._id;

  return createdById === currentUserId;
};

/*
  formatDateTime()
  Formats a date/time value into the user's local readable format.
*/
export const formatDateTime = (value) => {
  if (!value) {
    return "N/A";
  }

  return new Date(value).toLocaleString();
};