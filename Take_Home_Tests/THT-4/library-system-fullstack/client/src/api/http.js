import axios from 'axios';
import { clearSession, getSession, setSession } from '../utils/session';

const baseURL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

export const publicApi = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 15000,
});

export const api = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 15000,
});

function emit(name, detail = {}) {
  window.dispatchEvent(new CustomEvent(name, { detail }));
}

api.interceptors.request.use((config) => {
  const session = getSession();
  if (session?.accessToken) {
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config || {};
    const status = error.response?.status;

    if (status === 401 && !original._retry && !String(original.url || '').includes('/auth/refresh')) {
      original._retry = true;
      try {
        const refreshResponse = await publicApi.post('/auth/refresh', {});
        const data = refreshResponse.data?.data;
        if (data?.accessToken && data?.user) {
          const current = getSession() || {};
          const next = {
            ...current,
            accessToken: data.accessToken,
            user: data.user,
            role: data.user.role,
          };
          setSession(next);
          original.headers = original.headers || {};
          original.headers.Authorization = `Bearer ${data.accessToken}`;
          return api(original);
        }
      } catch (refreshError) {
        clearSession();
        emit('auth:unauthorized', { message: 'Session expired' });
        return Promise.reject(refreshError);
      }
      clearSession();
      emit('auth:unauthorized', { message: 'Session expired' });
    }

    if (status === 403) {
      emit('auth:forbidden', { message: error.response?.data?.message || 'Forbidden' });
    }

    return Promise.reject(error);
  }
);
