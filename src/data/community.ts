export interface PostData {
  id: string;
  author: string;
  initials: string;
  avatar: string;
  time: string;
  category: string;
  content: string;
  likes: number;
  comments: number;
  images: string[];
}

export interface CommentData {
  id: string;
  author: string;
  initials: string;
  avatar: string;
  time: string;
  text: string;
  likes: number;
}

export const posts: PostData[] = [
  {
    id: '1',
    author: 'Sparc Management',
    initials: 'SM',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200',
    time: '2 hours ago',
    category: 'Announcement',
    content: 'The pool area will be closed for maintenance on Saturday, July 4th from 8 AM to 5 PM. We apologize for the inconvenience. During this time, the gym and club room will remain open as usual.',
    likes: 24,
    comments: 5,
    images: ['https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=600'],
  },
  {
    id: '2',
    author: 'Arjohn Ely',
    initials: 'AE',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    time: '5 hours ago',
    category: 'General',
    content: 'Does anyone have a recommendation for a reliable plumber in the area? I have a leaking faucet that needs immediate attention. Thanks in advance!',
    likes: 8,
    comments: 12,
    images: [],
  },
  {
    id: '3',
    author: 'Sparc Management',
    initials: 'SM',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200',
    time: '1 day ago',
    category: 'Pinned Post',
    content: 'Welcome to the Sparc Community Thread! This is your space to connect with neighbors, share updates, and stay informed about community events and announcements. Please keep discussions respectful and on-topic.',
    likes: 45,
    comments: 18,
    images: [],
  },
  {
    id: '4',
    author: 'Sarah Jenkins',
    initials: 'SJ',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    time: '8 hours ago',
    category: 'Buy & Sell',
    content: 'Selling a barely used treadmill. Only 6 months old, works perfectly. $400 OBO. Pick up in building. DM me if interested!',
    likes: 15,
    comments: 7,
    images: ['https://images.unsplash.com/photo-1576678927484-cc907957088c?w=600'],
  },
  {
    id: '5',
    author: 'Mike Thompson',
    initials: 'MT',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    time: '1 day ago',
    category: 'Events',
    content: 'Who is going to the pool party next Monday? Would be great to meet some new neighbors!',
    likes: 32,
    comments: 24,
    images: [],
  },
];

export const comments: CommentData[] = [
  {
    id: '1',
    author: 'Lee Williamson',
    initials: 'LW',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    time: '1 hour ago',
    text: 'Thank you for the heads up! I will make sure to plan accordingly.',
    likes: 3,
  },
  {
    id: '2',
    author: 'Cedric Verdida',
    initials: 'CV',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200',
    time: '30 minutes ago',
    text: 'Will the gym be accessible during that time?',
    likes: 1,
  },
  {
    id: '3',
    author: 'Sparc Management',
    initials: 'SM',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200',
    time: '15 minutes ago',
    text: 'Yes, the gym will remain open as usual. Only the pool area will be affected.',
    likes: 5,
  },
];

export const filterTabs = ['Saved', 'General', 'Pinned Post', 'Buy & Sell', 'Events', 'More'];
