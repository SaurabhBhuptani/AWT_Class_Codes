import { publicApi } from './http';

export const logApi = {
  clientError: (payload) => publicApi.post('/logs/client', payload),
};
