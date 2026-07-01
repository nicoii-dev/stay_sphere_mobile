export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'guest' | 'host' | 'admin';
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  images: string[];
  location: {
    address: string;
    city: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  amenities: string[];
  rating: number;
  reviewsCount: number;
  hostId: string;
  hostName: string;
  hostAvatar?: string;
}

export interface Booking {
  id: string;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface Notification {
  id: string;
  type: 'booking' | 'payment' | 'message' | 'system';
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  data?: Record<string, unknown>;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
