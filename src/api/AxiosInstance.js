// src/api/axiosInstance.js
import axios from "axios";

// 🔐 AUTH API
export const authApi = axios.create({
  baseURL: "https://mars-backend-vnme.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// 🤖 CHAT API
export const chatApi = axios.create({
  baseURL: "https://orine-bot.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// 🔐 Token attach (AUTH)
authApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);