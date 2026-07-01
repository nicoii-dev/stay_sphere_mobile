export interface PropertyData {
  id: string;
  title: string;
  location: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  images: string[];
  description: string;
  bedrooms: number;
  bathrooms: number;
  amenities: string[];
  hostName: string;
  hostAvatar: string;
  hostInitials: string;
  hostRole: string;
  currency: string;
}

export const featuredProperties: PropertyData[] = [
  {
    id: '1',
    title: 'Luxury Beach Villa',
    location: 'Malibu, California',
    price: 450,
    rating: 4.9,
    reviewsCount: 128,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600',
    ],
    description: 'Experience luxury living at this stunning beachfront villa. With panoramic ocean views, private pool, and modern amenities, this is the perfect getaway for families and groups.',
    bedrooms: 4,
    bathrooms: 3,
    amenities: ['WiFi', 'Pool', 'AC', 'Kitchen', 'Parking', 'Gym', 'Beach Access'],
    hostName: 'Sarah Johnson',
    hostAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    hostInitials: 'SJ',
    hostRole: 'Superhost · 2 years hosting',
    currency: 'USD',
  },
  {
    id: '2',
    title: 'Modern Downtown Loft',
    location: 'New York City',
    price: 280,
    rating: 4.7,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600',
    ],
    description: 'Beautiful modern loft in the heart of downtown Manhattan. Floor-to-ceiling windows with stunning skyline views.',
    bedrooms: 2,
    bathrooms: 2,
    amenities: ['WiFi', 'AC', 'Gym', 'Doorman', 'Laundry'],
    hostName: 'Michael Chen',
    hostAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    hostInitials: 'MC',
    hostRole: 'Superhost · 3 years hosting',
    currency: 'USD',
  },
  {
    id: '3',
    title: 'Cozy Mountain Cabin',
    location: 'Aspen, Colorado',
    price: 350,
    rating: 4.8,
    reviewsCount: 73,
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600',
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600',
      'https://images.unsplash.com/photo-1542718610-a1d6569e782c?w=600',
      'https://images.unsplash.com/photo-1567008297187-7b33b6f73cd4?w=600',
    ],
    description: 'Escape to this charming mountain cabin surrounded by pine trees. Perfect for winter sports enthusiasts and nature lovers.',
    bedrooms: 3,
    bathrooms: 2,
    amenities: ['WiFi', 'Fireplace', 'Kitchen', 'Parking', 'Ski Access'],
    hostName: 'Emily Davis',
    hostAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    hostInitials: 'ED',
    hostRole: 'Superhost · 5 years hosting',
    currency: 'USD',
  },
  {
    id: '4',
    title: 'Sunset Beach House',
    location: 'Miami, Florida',
    price: 520,
    rating: 4.9,
    reviewsCount: 156,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600',
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
    ],
    description: 'Stunning beachfront property with private pool and tropical garden. Enjoy breathtaking sunsets from the rooftop terrace.',
    bedrooms: 5,
    bathrooms: 4,
    amenities: ['WiFi', 'Pool', 'AC', 'Kitchen', 'Parking', 'Beach Access', 'BBQ'],
    hostName: 'James Rodriguez',
    hostAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    hostInitials: 'JR',
    hostRole: 'Superhost · 4 years hosting',
    currency: 'USD',
  },
  {
    id: '5',
    title: 'Chic Studio Apartment',
    location: 'San Francisco, CA',
    price: 190,
    rating: 4.6,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600',
    ],
    description: 'Cozy studio in the heart of SF with modern finishes and great city views. Walking distance to public transit.',
    bedrooms: 1,
    bathrooms: 1,
    amenities: ['WiFi', 'AC', 'Laundry', 'Elevator'],
    hostName: 'Lisa Park',
    hostAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200',
    hostInitials: 'LP',
    hostRole: 'Host · 1 year hosting',
    currency: 'USD',
  },
  {
    id: '6',
    title: 'Rustic Farmhouse Retreat',
    location: 'Nashville, Tennessee',
    price: 310,
    rating: 4.8,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600',
      'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=600',
    ],
    description: 'Beautifully restored farmhouse on 10 acres. Peaceful country setting with modern amenities.',
    bedrooms: 4,
    bathrooms: 3,
    amenities: ['WiFi', 'Kitchen', 'Parking', 'Fireplace', 'BBQ', 'Pet Friendly'],
    hostName: 'Amanda Foster',
    hostAvatar: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200',
    hostInitials: 'AF',
    hostRole: 'Superhost · 6 years hosting',
    currency: 'USD',
  },
];

export const categories = [
  { id: '1', name: 'All', icon: 'home' as const },
  { id: '2', name: 'Villas', icon: 'tree' as const },
  { id: '3', name: 'Apartments', icon: 'city' as const },
  { id: '4', name: 'Cabins', icon: 'pine-tree' as const },
  { id: '5', name: 'Beach', icon: 'beach' as const },
];

export const filters = ['All', 'Price', 'Rating', 'Location', 'Amenities'];
