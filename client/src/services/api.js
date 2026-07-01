import axios from "axios";

const API = axios.create({
  baseURL: "https://task-tracker-backend-y0de.onrender.com/api",
});

export default API;