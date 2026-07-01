import Toast from 'react-native-simple-toast';
import { API } from '../config/api';
import { User } from '../types';
import api, { setToken, setRefreshToken, clearTokens } from '../services/api';

const DEMO_EMAIL = 'demo@staysphere.com';
const DEMO_PASSWORD = 'demo123';

const DEMO_USER: User = {
  id: 'demo-001',
  email: DEMO_EMAIL,
  name: 'Demo User',
  role: 'guest',
};

export function useAuth() {
  const login = async (payload: { email: string; password: string }) => {
    if (payload.email === DEMO_EMAIL && payload.password === DEMO_PASSWORD) {
      await setToken('demo-token-' + Date.now());
      await setRefreshToken('demo-refresh-' + Date.now());
      return { user: DEMO_USER, token: 'demo-token' };
    }

    try {
      const response = await api.post(`${API.API_URL}/auth/login`, payload);
      await setToken(response.data.token);
      await setRefreshToken(response.data.refreshToken);
      return response.data;
    } catch (error: any) {
      console.log('error', error.response);
      Toast.showWithGravity(
        error?.response?.data?.error ?? 'Login failed',
        Toast.LONG,
        Toast.CENTER,
      );
    }
  };

  const register = async (payload: {
    name: string;
    email: string;
    password: string;
  }) => {
    try {
      const response = await api.post(`${API.API_URL}/auth/register`, payload);
      await setToken(response.data.token);
      await setRefreshToken(response.data.refreshToken);
      return response.data;
    } catch (error: any) {
      console.log('error', error.response);
      Toast.showWithGravity(
        error?.response?.data?.error ?? 'Registration failed',
        Toast.LONG,
        Toast.CENTER,
      );
    }
  };

  const me = async () => {
    try {
      const response = await api.get(`${API.API_URL}/auth/me`);
      return response.data;
    } catch (error: any) {
      console.log('error', error.response);
      if (error.response?.status === 401) {
        await clearTokens();
      }
      Toast.showWithGravity(
        error?.response?.data?.error ?? 'Something went wrong',
        Toast.LONG,
        Toast.CENTER,
      );
    }
  };

  const logout = async () => {
    try {
      await api.post(`${API.API_URL}/auth/logout`);
    } catch (error: any) {
      console.log(error);
    } finally {
      await clearTokens();
    }
  };

  return { login, register, me, logout };
}

export { DEMO_EMAIL, DEMO_PASSWORD };
