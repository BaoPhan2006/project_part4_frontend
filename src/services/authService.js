/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: services/authService.js
  Description: Handles authentication requests and localStorage session management.
*/

import API from "./api";

/*
  getAuthConfig()
  Reads the saved user session from localStorage and returns
  the Authorization header needed for protected API requests.
*/
const getAuthConfig = () => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    return {};
  }

  try {
    const parsedUser = JSON.parse(storedUser);

    return {
      headers: {
        Authorization: `Bearer ${parsedUser?.token || ""}`,
      },
    };
  } catch (error) {
    localStorage.removeItem("user");
    return {};
  }
};

/*
  login()
  Sends login data to the backend and stores the returned
  token and user information in localStorage.
*/
export const login = async (data) => {
  const res = await API.post("/auth/login", data);

  const authData = {
    token: res.data.token,
    user: res.data.user,
  };

  localStorage.setItem("user", JSON.stringify(authData));
  return authData;
};

/*
  register()
  Sends registration data to the backend to create a new account.
*/
export const register = async (data) => {
  return API.post("/auth/register", data);
};

/*
  getProfile()
  Retrieves the currently logged-in user's profile.
*/
export const getProfile = async () => {
  return API.get("/auth/profile", getAuthConfig());
};

/*
  updateProfile()
  Sends updated profile data to the backend and refreshes
  the saved token and user information in localStorage.
*/
export const updateProfile = async (data) => {
  const res = await API.put("/auth/profile", data, getAuthConfig());

  const updatedAuthData = {
    token: res.data.token,
    user: res.data.user,
  };

  localStorage.setItem("user", JSON.stringify(updatedAuthData));
  return res;
};

/*
  logout()
  Removes the current user session from localStorage.
*/
export const logout = () => {
  localStorage.removeItem("user");
};

/*
  getStoredUser()
  Safely reads the saved user session from localStorage.
*/
export const getStoredUser = () => {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser);
  } catch (error) {
    localStorage.removeItem("user");
    return null;
  }
};

/*
  isLoggedIn()
  Returns true when the saved session contains a valid token.
*/
export const isLoggedIn = () => {
  const storedUser = getStoredUser();
  return !!storedUser?.token;
};