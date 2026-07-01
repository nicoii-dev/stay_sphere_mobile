import Toast from 'react-native-simple-toast';
import { API } from '../config/api';
import api from '../services/api';

export function useProperties() {
  const fetchProperties = async (params?: Record<string, any>) => {
    try {
      const response = await api.get(`${API.API_URL}/properties`, { params });
      return response.data;
    } catch (error: any) {
      console.log('error', error.response);
      Toast.showWithGravity(
        error?.response?.data?.error ?? 'Something went wrong',
        Toast.LONG,
        Toast.CENTER,
      );
    }
  };

  const fetchProperty = async (id: string) => {
    try {
      const response = await api.get(`${API.API_URL}/properties/${id}`);
      return response.data;
    } catch (error: any) {
      console.log('error', error.response);
      Toast.showWithGravity(
        error?.response?.data?.error ?? 'Something went wrong',
        Toast.LONG,
        Toast.CENTER,
      );
    }
  };

  return { fetchProperties, fetchProperty };
}
