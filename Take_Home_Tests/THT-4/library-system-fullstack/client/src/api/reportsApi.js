import { api } from './http';

export const reportsApi = {
  overdue: (params) => api.get('/reports/overdue', { params }),
  popular: (params) => api.get('/reports/popular', { params }),
  history: (userId, params) => api.get(`/reports/history/${userId}`, { params }),
  inventory: () => api.get('/reports/inventory'),
};
