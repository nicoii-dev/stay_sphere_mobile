import axios from 'axios';
import { storage } from '../hooks/useStorage';
import { API } from '../config/api';


const STORAGE_KEY_TOKEN = '@stay_sphere_token';
const STORAGE_KEY_REFRESH = '@stay_sphere_refresh';

const api = axios.create({
  baseURL: API.API_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = storage.getString(STORAGE_KEY_TOKEN);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

api.interceptors.response.use(
  (response) => response,
  async (error: any) => {
    if (error.response?.status === 401 && !error.config._retry) {
      error.config._retry = true;
      const refreshToken = storage.getString(STORAGE_KEY_REFRESH);
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API.API_URL}/auth/refresh`, {
            refreshToken,
          });
          storage.set(STORAGE_KEY_TOKEN, data.token);
          error.config.headers.Authorization = `Bearer ${data.token}`;
          return api(error.config);
        } catch {
          storage.remove(STORAGE_KEY_TOKEN);
          storage.remove(STORAGE_KEY_REFRESH);
        }
      }
    }
    return Promise.reject(error);
  },
);

export function setToken(token: string) {
  storage.set(STORAGE_KEY_TOKEN, token);
}

export function setRefreshToken(token: string) {
  storage.set(STORAGE_KEY_REFRESH, token);
}

export function getToken(): string | undefined {
  return storage.getString(STORAGE_KEY_TOKEN);
}

export function clearTokens() {
  storage.remove(STORAGE_KEY_TOKEN);
  storage.remove(STORAGE_KEY_REFRESH);
}

export function getRefreshToken(): string | undefined {
  return storage.getString(STORAGE_KEY_REFRESH);
}

export default api;
