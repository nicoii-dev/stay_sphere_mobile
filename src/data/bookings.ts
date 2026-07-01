export interface BookingData {
  id: string;
  property: string;
  location: string;
  image: string;
  checkIn: string;
  checkOut: string;
  checkInTime: string;
  checkOutTime: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  price: number;
  cleaningFee: number;
  serviceFee: number;
  taxes: number;
  guests: number;
  bedrooms: number;
}

export const bookings: BookingData[] = [
  {
    id: '1',
    property: 'Beachfront Paradise',
    location: 'Malibu, CA',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600',
    checkIn: 'Jun 15, 2026',
    checkOut: 'Jun 20, 2026',
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    status: 'confirmed',
    price: 2250,
    cleaningFee: 120,
    serviceFee: 180,
    taxes: 225,
    guests: 4,
    bedrooms: 2,
  },
  {
    id: '2',
    property: 'Downtown Luxury Loft',
    location: 'New York, NY',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600',
    checkIn: 'Jul 1, 2026',
    checkOut: 'Jul 5, 2026',
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    status: 'pending',
    price: 1400,
    cleaningFee: 80,
    serviceFee: 100,
    taxes: 140,
    guests: 2,
    bedrooms: 1,
  },
  {
    id: '3',
    property: 'Mountain View Cabin',
    location: 'Aspen, CO',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600',
    checkIn: 'May 1, 2026',
    checkOut: 'May 5, 2026',
    checkInTime: '4:00 PM',
    checkOutTime: '10:00 AM',
    status: 'completed',
    price: 1120,
    cleaningFee: 90,
    serviceFee: 85,
    taxes: 112,
    guests: 6,
    bedrooms: 3,
  },
  {
    id: '4',
    property: 'Sunset Beach House',
    location: 'Miami, FL',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600',
    checkIn: 'Aug 10, 2026',
    checkOut: 'Aug 17, 2026',
    checkInTime: '3:00 PM',
    checkOutTime: '11:00 AM',
    status: 'confirmed',
    price: 3640,
    cleaningFee: 150,
    serviceFee: 200,
    taxes: 364,
    guests: 8,
    bedrooms: 4,
  },
  {
    id: '5',
    property: 'Chic Studio Apartment',
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600',
    checkIn: 'Mar 20, 2026',
    checkOut: 'Mar 25, 2026',
    checkInTime: '3:00 PM',
    checkOutTime: '12:00 PM',
    status: 'cancelled',
    price: 950,
    cleaningFee: 60,
    serviceFee: 70,
    taxes: 95,
    guests: 1,
    bedrooms: 1,
  },
  {
    id: '6',
    property: 'Rustic Farmhouse Retreat',
    location: 'Nashville, TN',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
    checkIn: 'Sep 5, 2026',
    checkOut: 'Sep 8, 2026',
    checkInTime: '2:00 PM',
    checkOutTime: '10:00 AM',
    status: 'pending',
    price: 930,
    cleaningFee: 75,
    serviceFee: 65,
    taxes: 93,
    guests: 5,
    bedrooms: 3,
  },
];

export const statusColors: Record<string, string> = {
  confirmed: '#10B981',
  pending: '#F59E0B',
  completed: '#3B82F6',
  cancelled: '#EF4444',
};

export const bookingTabs = ['Upcoming', 'Active', 'Completed', 'Cancelled'];
