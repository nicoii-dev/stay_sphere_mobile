export interface EventData {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  icon: string;
  image: string;
  description: string;
  spotsLeft: number;
  hostName: string;
  hostInitials: string;
  hostRole: string;
}

export const events: EventData[] = [
  {
    id: '1',
    title: 'Pool Party',
    date: 'Mon, Apr 18',
    time: '1:00PM - 3:00PM',
    location: 'Swimming Pool',
    icon: 'pool',
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600',
    description: 'Dive into fun at our community pool party! Enjoy music, refreshments, and great company by the poolside.',
    spotsLeft: 12,
    hostName: 'Jessica Martinez',
    hostInitials: 'JM',
    hostRole: 'Community Manager',
  },
  {
    id: '2',
    title: 'Iyengar Yoga',
    date: 'Tue, Apr 19',
    time: '9:00AM - 10:00AM',
    location: 'Yoga Lawn',
    icon: 'yoga',
    image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600',
    description: 'Start your morning with a rejuvenating Iyengar yoga session. Suitable for all skill levels.',
    spotsLeft: 8,
    hostName: 'Anika Patel',
    hostInitials: 'AP',
    hostRole: 'Yoga Instructor',
  },
  {
    id: '3',
    title: 'Body Tone Up',
    date: 'Wed, Apr 20',
    time: '10:30AM - 11:30AM',
    location: 'Fitness Room',
    icon: 'dumbbell',
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600',
    description: 'High-energy body toning workout combining strength training and cardio exercises.',
    spotsLeft: 15,
    hostName: 'Marcus Williams',
    hostInitials: 'MW',
    hostRole: 'Fitness Trainer',
  },
  {
    id: '4',
    title: 'Dodge Ball',
    date: 'Thu, Apr 21',
    time: '2:00PM - 4:00PM',
    location: 'Annex',
    icon: 'volleyball',
    image: 'https://images.unsplash.com/photo-1579047440583-43a690fe2243?w=600',
    description: 'Get your game on with community dodgeball! Teams will be formed on the spot.',
    spotsLeft: 20,
    hostName: 'David Kim',
    hostInitials: 'DK',
    hostRole: 'Activities Coordinator',
  },
  {
    id: '5',
    title: 'Club Room Night',
    date: 'Fri, Apr 22',
    time: '6:00PM - 9:00PM',
    location: 'Club Room',
    icon: 'seat-outline',
    image: 'https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=600',
    description: 'Join us for a relaxed evening in the club room with board games, snacks, and socializing.',
    spotsLeft: 25,
    hostName: 'Jessica Martinez',
    hostInitials: 'JM',
    hostRole: 'Community Manager',
  },
  {
    id: '6',
    title: 'Restorative Yoga',
    date: 'Sat, Apr 23',
    time: '8:00AM - 9:30AM',
    location: 'Wellness Room',
    icon: 'meditation',
    image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=600',
    description: 'Wind down your week with a restorative yoga session focused on relaxation and mindfulness.',
    spotsLeft: 6,
    hostName: 'Anika Patel',
    hostInitials: 'AP',
    hostRole: 'Yoga Instructor',
  },
];
