export type Category = 'Electrician' | 'Gym Trainer' | 'Photographer' | 'Tutor';

export interface Provider {
  id: string;
  name: string;
  category: Category;
  location: string;
  pricePerHour: number;
  rating: number;
  reviewsCount: number;
  featured: boolean;
  imageUrl: string;
  bio: string;
}

export const mockProviders: Provider[] = [
  {
    id: '1',
    name: 'John Doe',
    category: 'Electrician',
    location: 'Downtown',
    pricePerHour: 80,
    rating: 4.8,
    reviewsCount: 124,
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Master electrician with 15 years of experience in residential and commercial wiring.',
  },
  {
    id: '2',
    name: 'Jane Smith',
    category: 'Gym Trainer',
    location: 'Westside',
    pricePerHour: 50,
    rating: 4.9,
    reviewsCount: 89,
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Certified personal trainer specializing in strength and conditioning.',
  },
  {
    id: '3',
    name: 'Alice Johnson',
    category: 'Photographer',
    location: 'North Hills',
    pricePerHour: 120,
    rating: 4.7,
    reviewsCount: 56,
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1554046920-90dc20695352?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Award-winning portrait and event photographer capturing your best moments.',
  },
  {
    id: '4',
    name: 'Bob Williams',
    category: 'Tutor',
    location: 'Eastside',
    pricePerHour: 40,
    rating: 4.6,
    reviewsCount: 200,
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1577880216142-8549e9488dad?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Experienced math and science tutor for high school and college students.',
  },
  {
    id: '5',
    name: 'Charlie Brown',
    category: 'Electrician',
    location: 'Southside',
    pricePerHour: 65,
    rating: 4.5,
    reviewsCount: 45,
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Reliable electrician for all your home repair needs.',
  },
  {
    id: '6',
    name: 'Diana Prince',
    category: 'Gym Trainer',
    location: 'Downtown',
    pricePerHour: 60,
    rating: 5.0,
    reviewsCount: 150,
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Helping you achieve your fitness goals with personalized workout plans.',
  },
  {
    id: '7',
    name: 'Eva Green',
    category: 'Photographer',
    location: 'Westside',
    pricePerHour: 100,
    rating: 4.8,
    reviewsCount: 80,
    featured: false,
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Creative photographer specializing in natural light and candid shots.',
  },
  {
    id: '8',
    name: 'Frank Castle',
    category: 'Tutor',
    location: 'North Hills',
    pricePerHour: 45,
    rating: 4.7,
    reviewsCount: 110,
    featured: true,
    imageUrl: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    bio: 'Dedicated language tutor fluent in Spanish, French, and German.',
  }
];
