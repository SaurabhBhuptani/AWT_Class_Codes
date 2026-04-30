import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

/* Global error interceptor */
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.error || "Server not reachable";

    return Promise.reject(message);
  }
);

export default API;