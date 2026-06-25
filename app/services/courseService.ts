import { apiClient } from "../lib/apiClient";

export const courseService = {
  getAll: () => apiClient.get("/courses"),
  getById: (id: string) => apiClient.get(`/courses/${id}`),
};
