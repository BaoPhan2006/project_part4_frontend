/*
  COMP229 Group Project
  Web App Name: Event Booking System
  Developers:
  - Hoang Quoc Bao Phan - 301504529
  - Minh Nhan (Ethan) Nguyen - 301478370
  - Trung Hieu Nguyen - 301468058
  - Sahil - 301482674
  File: services/api.js
  Description: Creates the shared Axios instance used for all frontend API requests.
*/

import axios from "axios";

/*
  API
  Shared Axios client configured with the backend base URL.
*/
const API = axios.create({
  baseURL: "https://project-part4-backend.onrender.com/api",
});

export default API;