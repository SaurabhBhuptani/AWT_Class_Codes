import { publicApi } from './http';

export const authApi = {
  login: (payload) => publicApi.post('/auth/login', payload),
  register: (payload) => publicApi.post('/auth/register', payload),
  me: () => publicApi.get('/auth/me'),
  logout: () => publicApi.post('/auth/logout', {}),
};
