import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

export const getTasks = (params) => api.get("/tasks", { params });
export const getTaskStats = () => api.get("/tasks/stats");
export const addTask = (payload) => api.post("/tasks", payload);
export const removeTask = (id) => api.delete(`/tasks/${id}`);