export interface OnboardingSlideData {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const onboardingSlides: OnboardingSlideData[] = [
  {
    id: '1',
    title: 'Welcome to StaySphere',
    description: 'Discover and book unique stays around the world with ease. Your perfect home away from home.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600',
  },
  {
    id: '2',
    title: 'Seamless Booking',
    description: 'Book your perfect stay in just a few taps. No hassle, no stress. Instant confirmation guaranteed.',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600',
  },
  {
    id: '3',
    title: 'Manage Everything',
    description: 'From check-in to check-out, manage your entire stay from one place. Services, amenities, and more.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600',
  },
];

export const demoCredentials = {
  email: 'demo@staysphere.com',
  password: 'demo123',
};
