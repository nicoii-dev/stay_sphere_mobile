import Toast from 'react-native-simple-toast';
import { API } from '../config/api';
import api from '../services/api';

export function useBookings() {
  const fetchBookings = async (params?: Record<string, any>) => {
    try {
      const response = await api.get(`${API.API_URL}/bookings`, { params });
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

  return { fetchBookings };
}
