import { api } from './http';

export const transactionsApi = {
  list: (params) => api.get('/transactions', { params }),
  myHistory: (params) => api.get('/transactions/me', { params }),
  issue: (payload) => api.post('/transactions/issue', payload),
  renew: (id) => api.patch(`/transactions/${id}/renew`, {}),
  return: (id) => api.patch(`/transactions/${id}/return`, {}),
};
