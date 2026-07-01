export interface PartnerData {
  id: string;
  name: string;
  discount: string;
  poweredBy: string;
  image: string;
  description: string;
  website: string;
}

export interface OfferCategoryData {
  id: string;
  name: string;
  icon: string;
}

export const partners: PartnerData[] = [
  {
    id: '1',
    name: 'Sparc x Amenify',
    discount: '50% off your first month',
    poweredBy: 'Powered by Amenify',
    image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600',
    description: 'Get premium amenity services at half the price. From cleaning to maintenance, Amenify has you covered with professional and reliable service providers.',
    website: 'https://amenify.com',
  },
  {
    id: '2',
    name: 'Sparc x Coffeepot',
    discount: '20% off',
    poweredBy: 'Powered by Coffeepot',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600',
    description: 'Enjoy freshly brewed coffee and pastries at a discount. Coffeepot brings the best local coffee experience right to your neighborhood.',
    website: 'https://coffeepot.com',
  },
  {
    id: '3',
    name: 'Sparc x FreshBites',
    discount: 'Free delivery on first 5 orders',
    poweredBy: 'Powered by FreshBites',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600',
    description: 'Healthy meals delivered to your door. FreshBites offers chef-prepared meals using locally sourced ingredients.',
    website: 'https://freshbites.com',
  },
  {
    id: '4',
    name: 'Sparc x CleanPro',
    discount: '30% off deep cleaning',
    poweredBy: 'Powered by CleanPro',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600',
    description: 'Professional cleaning services at exclusive resident rates. CleanPro uses eco-friendly products and trained staff.',
    website: 'https://cleanpro.com',
  },
];

export const offerCategories: OfferCategoryData[] = [
  { id: '1', name: 'Neighborhood Partners', icon: 'handshake' },
  { id: '2', name: 'Club Lincoln', icon: 'star' },
  { id: '3', name: 'Instant Delivery', icon: 'truck-delivery' },
  { id: '4', name: 'Moving Storage', icon: 'warehouse' },
  { id: '5', name: 'Travel & Hospitality', icon: 'airplane' },
  { id: '6', name: 'Health & Wellness', icon: 'heart-pulse' },
];

export const offerCategoryNames = [
  'Neighborhood Partners',
  'Club Lincoln',
  'Instant Delivery',
  'Moving Storage',
  'Travel & Hospitality',
  'Health & Wellness',
];
