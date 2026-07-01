import axios from 'axios';
import { API } from '../config/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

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
  async (config) => {
    const token = await AsyncStorage.getItem(STORAGE_KEY_TOKEN);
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
      const refreshToken = await AsyncStorage.getItem(STORAGE_KEY_REFRESH);
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${API.API_URL}/auth/refresh`, {
            refreshToken,
          });
          await AsyncStorage.setItem(STORAGE_KEY_TOKEN, data.token);
          error.config.headers.Authorization = `Bearer ${data.token}`;
          return api(error.config);
        } catch {
          await AsyncStorage.removeItem(STORAGE_KEY_TOKEN);
          await AsyncStorage.removeItem(STORAGE_KEY_REFRESH);
        }
      }
    }
    return Promise.reject(error);
  },
);

export async function setToken(token: string) {
  await AsyncStorage.setItem(STORAGE_KEY_TOKEN, token);
}

export async function setRefreshToken(token: string) {
  await AsyncStorage.setItem(STORAGE_KEY_REFRESH, token);
}

export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem(STORAGE_KEY_TOKEN);
}

export async function clearTokens() {
  await AsyncStorage.removeItem(STORAGE_KEY_TOKEN);
  await AsyncStorage.removeItem(STORAGE_KEY_REFRESH);
}

export async function getRefreshToken(): Promise<string | null> {
  return AsyncStorage.getItem(STORAGE_KEY_REFRESH);
}

export default api;
