import { api } from "./api";

export const adminApi = {
  getSummary: async () => {
    const res = await api.get("/admin/summary");
    return res.data;
  },

  getUsers: async () => {
    const res = await api.get("/admin/users");
    return res.data;
  },

  getCourses: async () => {
    const res = await api.get("/admin/courses");
    return res.data;
  },

  getAIStats: async () => {
    const res = await api.get("/admin/ai");
    return res.data;
  },

  getUserById: async (id: string) => (await api.get(`/admin/users/${id}`)).data,

  updateUser: async (id: string, payload: any) =>
    (await api.patch(`/admin/users/${id}`, payload)).data,

  deleteUser: async (id: string) =>
    (await api.delete(`/admin/users/${id}`)).data,

  updateUserRole: async (id: string, role: string) =>
    (await api.patch(`/admin/users/${id}/role`, { role })).data,

  banUser: async (id: string) =>
    (await api.patch(`/admin/users/${id}/ban`)).data,

  getAnalyticsOverview: async () =>
    (await api.get("/admin/analytics/overview")).data,

  getUserGrowth: async () =>
    (await api.get("/admin/analytics/user-growth")).data,

  getCourseEngagement: async () =>
    (await api.get("/admin/analytics/course-engagement")).data,

  getQuizStats: async () => (await api.get("/admin/analytics/quiz-stats")).data,

  getAIUsageStats: async () => (await api.get("/admin/analytics/ai-usage")).data,
};
