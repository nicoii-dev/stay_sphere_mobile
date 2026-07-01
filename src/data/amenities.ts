export interface AmenityData {
  id: string;
  name: string;
  icon: string;
  image: string;
  description: string;
  price: string;
  hours: string;
  rules: string[];
  capacity: string;
}

export const amenities: AmenityData[] = [
  {
    id: '1',
    name: 'Annex',
    icon: 'sofa',
    image: 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=600',
    description: 'A versatile space perfect for gatherings, events, or simply relaxing with friends and family.',
    price: 'Free',
    hours: '8:00am - 10:00pm',
    capacity: 'Up to 20 guests',
    rules: [
      'No outside food or drinks allowed',
      'Please clean up after use',
      'Respect quiet hours after 10pm',
      'Maximum capacity may apply',
      'Children must be supervised',
    ],
  },
  {
    id: '2',
    name: 'Flex Room',
    icon: 'grid',
    image: 'https://images.unsplash.com/photo-1577412647305-991150c7d163?w=600',
    description: 'A flexible workspace designed for meetings, study groups, and creative sessions.',
    price: 'Free',
    hours: '6:00am - 10:00pm',
    capacity: 'Up to 10 guests',
    rules: [
      'No food or drinks near equipment',
      'Please clean up after use',
      'Reserve in advance for groups',
      'Keep noise to a minimum',
    ],
  },
  {
    id: '3',
    name: 'Community Lounge',
    icon: 'seat-outline',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600',
    description: 'A comfortable lounge area to socialize, read, or enjoy complimentary coffee and tea.',
    price: 'Free',
    hours: '6:00am - 11:00pm',
    capacity: 'Up to 30 guests',
    rules: [
      'No outside food or drinks allowed',
      'Please clean up after use',
      'Respect quiet hours',
      'Furniture must stay in place',
    ],
  },
  {
    id: '4',
    name: 'Pool & Pool Terrace',
    icon: 'pool',
    image: 'https://images.unsplash.com/photo-1560743641-3914f2c45636?w=600',
    description: 'Enjoy our sparkling pool and sun terrace. Perfect for swimming, lounging, and socializing.',
    price: 'Free',
    hours: '7:00am - 8:00pm',
    capacity: 'Up to 40 guests',
    rules: [
      'No diving',
      'Shower before entering pool',
      'Children must be supervised',
      'No glass containers',
      'Proper swimwear required',
      'No pets in pool area',
    ],
  },
  {
    id: '5',
    name: 'Fitness Room & Yoga Lawn',
    icon: 'dumbbell',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600',
    description: 'State-of-the-art fitness equipment and a serene yoga lawn for your wellness routine.',
    price: 'Free',
    hours: '5:00am - 10:00pm',
    capacity: 'Up to 15 guests',
    rules: [
      'Wipe down equipment after use',
      'Return weights to rack',
      'No loud music',
      'Proper athletic attire required',
      'Limit 30 min on cardio machines',
    ],
  },
  {
    id: '6',
    name: 'Wellness Room',
    icon: 'spa',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbec6d?w=600',
    description: 'A peaceful space for meditation, massage, and wellness activities.',
    price: 'Free',
    hours: '6:00am - 9:00pm',
    capacity: 'Up to 5 guests',
    rules: [
      'Silence please',
      'No phones allowed',
      'Remove shoes at entrance',
      'Book in advance',
      'Essential oils provided',
    ],
  },
];
