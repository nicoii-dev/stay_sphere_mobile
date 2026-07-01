export interface ChatThreadData {
  id: string;
  name: string;
  initials: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: boolean;
  status: 'online' | 'offline' | 'away';
  role: string;
}

export interface MessageData {
  id: string;
  text: string;
  time: string;
  sent: boolean;
}

export const chatThreads: ChatThreadData[] = [
  {
    id: '1',
    name: 'Wendale Dy',
    initials: 'WD',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    lastMessage: 'Sure, see you tomorrow!',
    time: '2m',
    unread: true,
    status: 'online',
    role: 'Neighbor',
  },
  {
    id: '2',
    name: 'Arjohn Ely',
    initials: 'AE',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    lastMessage: 'The maintenance request has been submitted.',
    time: '1h',
    unread: false,
    status: 'offline',
    role: 'Maintenance Team',
  },
  {
    id: '3',
    name: 'Lee Williamson',
    initials: 'LW',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    lastMessage: 'Thanks for the update!',
    time: '3h',
    unread: true,
    status: 'away',
    role: 'Neighbor',
  },
  {
    id: '4',
    name: 'Cedric Verdida',
    initials: 'CV',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    lastMessage: 'Let me check the availability.',
    time: '5h',
    unread: false,
    status: 'online',
    role: 'Front Desk',
  },
  {
    id: '5',
    name: 'Hanneh Rejas',
    initials: 'HR',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    lastMessage: 'I will send the documents shortly.',
    time: '1d',
    unread: false,
    status: 'offline',
    role: 'Property Manager',
  },
  {
    id: '6',
    name: 'Sarah Johnson',
    initials: 'SJ',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    lastMessage: 'Check-in instructions have been sent to your email.',
    time: '2d',
    unread: false,
    status: 'online',
    role: 'Host',
  },
];

export const sampleMessages: MessageData[] = [
  { id: '1', text: 'Hi, I wanted to check on the maintenance request.', time: '9:41 AM', sent: true },
  { id: '2', text: 'Good morning! Yes, we have received your request and a technician will be assigned shortly.', time: '9:43 AM', sent: false },
  { id: '3', text: 'Great, thank you! Do you have an estimated time of arrival?', time: '9:45 AM', sent: true },
  { id: '4', text: 'The technician should arrive between 2-4 PM today.', time: '9:46 AM', sent: false },
  { id: '5', text: 'Perfect, I will be home. Thanks for the update!', time: '9:48 AM', sent: true },
  { id: '6', text: 'Please make sure someone is available to let them in.', time: '9:50 AM', sent: false },
  { id: '7', text: 'Will do. Thanks for the reminder!', time: '9:52 AM', sent: true },
];
