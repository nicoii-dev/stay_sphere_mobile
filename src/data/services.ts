export interface ServiceData {
  id: string;
  name: string;
  icon: string;
  price: number;
  description: string;
  image: string;
  inclusions: string[];
}

export const serviceCategories: ServiceData[] = [
  {
    id: '1',
    name: 'Home Cleaning',
    icon: 'broom',
    price: 45,
    description: 'Professional home cleaning service for a sparkling clean space.',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600',
    inclusions: [
      'Living Room Cleaning',
      'Kitchen Cleaning',
      'Bedroom Cleaning',
      'Bathroom Cleaning',
      'Floor Mopping',
      'Dusting',
      'Trash Removal',
    ],
  },
  {
    id: '2',
    name: 'Laundry',
    icon: 'washing-machine',
    price: 25,
    description: 'Wash and fold laundry service with eco-friendly detergents.',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?w=600',
    inclusions: [
      'Wash & Dry',
      'Folding',
      'Stain Treatment',
      'Delicates Care',
      'Same Day Available',
    ],
  },
  {
    id: '3',
    name: 'Package Room Pick Up',
    icon: 'package-variant',
    price: 10,
    description: 'Package collection and delivery right to your door.',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=600',
    inclusions: [
      'Package Collection',
      'Doorstep Delivery',
      'Real-time Tracking',
      'Secure Handling',
      'Notification on Arrival',
    ],
  },
  {
    id: '4',
    name: 'Unit Maintenance',
    icon: 'wrench',
    price: 35,
    description: 'General maintenance and repairs for your unit.',
    image: 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?w=600',
    inclusions: [
      'Fixture Repair',
      'Plumbing Fixes',
      'Electrical Checks',
      'Furniture Assembly',
      'Paint Touch-ups',
    ],
  },
  {
    id: '5',
    name: 'Installation Services',
    icon: 'tools',
    price: 50,
    description: 'Professional installation services for appliances and fixtures.',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600',
    inclusions: [
      'Appliance Installation',
      'TV Mounting',
      'Smart Home Setup',
      'Furniture Assembly',
      'Curtain Installation',
    ],
  },
  {
    id: '6',
    name: 'Deep Cleaning',
    icon: 'spray-bottle',
    price: 80,
    description: 'Thorough deep cleaning service for a complete refresh.',
    image: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=600',
    inclusions: [
      'Carpet Shampooing',
      'Window Cleaning',
      'Baseboard Cleaning',
      'Cabinet Interior',
      'Oven & Fridge Cleaning',
      'All Rooms Included',
    ],
  },
];

export const timeSlots = [
  '8:00AM - 9:00AM',
  '9:00AM - 10:00AM',
  '10:00AM - 11:00AM',
  '11:00AM - 12:00PM',
  '12:00PM - 1:00PM',
  '1:00PM - 2:00PM',
  '2:00PM - 3:00PM',
  '3:00PM - 4:00PM',
  '4:00PM - 5:00PM',
];
