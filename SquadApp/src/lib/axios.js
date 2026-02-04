import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://localhost:5001/api", // Asegúrate que sea /api si es tu estructura
  withCredentials: true, // ← IMPORTANTE para enviar cookies
  headers: {
    "Content-Type": "application/json",
  },
});