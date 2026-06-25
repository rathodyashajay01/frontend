import { apiClient } from "../lib/apiClient";

export const quizService = {
  getQuiz: (id: string) => apiClient.get(`/quiz/${id}`),

  submitQuiz: (payload: any) =>
    apiClient.post("/progress/quiz-submit", payload),
};
