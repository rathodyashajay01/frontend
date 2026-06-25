import { api } from "../lib/api";

export const lessonService = {
  getLesson: (id: string) => api.get(`/lessons/${id}`),
  completeLesson: (id: string) =>
    api.post("/progress/lesson/complete", { lessonId: id }),
};
