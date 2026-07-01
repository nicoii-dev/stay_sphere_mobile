export interface NotificationData {
  id: string;
  type: 'booking' | 'payment' | 'message' | 'system';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export const notifications: NotificationData[] = [
  {
    id: '1',
    type: 'booking',
    title: 'Booking Confirmed',
    message: 'Your booking at Beachfront Paradise has been confirmed. Get ready for an amazing stay!',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '2',
    type: 'payment',
    title: 'Payment Successful',
    message: 'Payment of $2,250 for Beachfront Paradise was successful. Receipt has been sent to your email.',
    time: '2 hours ago',
    read: false,
  },
  {
    id: '3',
    type: 'message',
    title: 'New Message from Host',
    message: 'Sarah has sent you a message about your upcoming stay. Check the local recommendations!',
    time: '5 hours ago',
    read: false,
  },
  {
    id: '4',
    type: 'system',
    title: 'Welcome to StaySphere',
    message: 'Thank you for joining! Start exploring properties near you and find your perfect stay.',
    time: '1 day ago',
    read: true,
  },
  {
    id: '5',
    type: 'booking',
    title: 'Booking Reminder',
    message: 'Your stay at Mountain View Cabin starts in 3 days. Check-in instructions will be sent soon.',
    time: '2 days ago',
    read: true,
  },
  {
    id: '6',
    type: 'payment',
    title: 'Rent Payment Due',
    message: 'Your monthly rent of $2,299 is due in 5 days. Please ensure sufficient funds.',
    time: '3 days ago',
    read: true,
  },
  {
    id: '7',
    type: 'system',
    title: 'Maintenance Update',
    message: 'Your maintenance request #1234 has been marked as in progress. A technician has been assigned.',
    time: '4 days ago',
    read: true,
  },
  {
    id: '8',
    type: 'message',
    title: 'Community Reply',
    message: 'Lee Williamson replied to your comment on the community thread.',
    time: '5 days ago',
    read: true,
  },
];

export const typeIcons: Record<string, string> = {
  booking: 'calendar-check',
  payment: 'credit-card',
  message: 'message-text',
  system: 'information',
};

export const typeColors: Record<string, string> = {
  booking: '#4F46E5',
  payment: '#10B981',
  message: '#3B82F6',
  system: '#F59E0B',
};
