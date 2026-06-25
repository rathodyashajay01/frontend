import axios from "axios";
import { apiClient } from "./apiClient";

export const api = axios.create({
  baseURL: "http://localhost:3001",
});

// Attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    // ensure headers object exists and set Authorization
    (config.headers as Record<string, string> | undefined) =
      config.headers || {};
    (config.headers as Record<string, string>).Authorization =
      `Bearer ${token}`;
  }

  return config;
});
