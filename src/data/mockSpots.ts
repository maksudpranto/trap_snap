export type Category = 'Food' | 'Culture' | 'Nature' | 'Activities' | 'Viewpoint';

export interface Spot {
  id: string;
  name: string;
  image: string;
  description: string;
  category: Category;
  travelTime: string;
  duration?: string;
  budget?: string;
  rating: number;
  city?: string;
  location: {
    lat: number;
    lng: number;
  };
}

export const mockSpots: Spot[] = [
  {
    id: '1',
    name: 'The Secret Garden Cafe',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
    description: 'A cozy, plant-filled cafe tucked away in a quiet alley. Famous for its homemade lavender lemonade and tranquil atmosphere.',
    category: 'Food',
    travelTime: '10 mins',
    rating: 4.8,
    location: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: '2',
    name: 'Neon Street Art Wall',
    image: 'https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?auto=format&fit=crop&q=80&w=800',
    description: 'An ever-evolving mural wall featuring works by local street artists. Best viewed during sunset when the colors pop.',
    category: 'Culture',
    travelTime: '15 mins',
    rating: 4.5,
    location: { lat: 40.7138, lng: -74.0070 }
  },
  {
    id: '3',
    name: 'Hidden Riverside Path',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=800',
    description: 'A secluded trail along the river that remains unknown to most tourists. Perfect for a peaceful evening walk or morning jog.',
    category: 'Nature',
    travelTime: '20 mins',
    rating: 4.9,
    location: { lat: 40.7148, lng: -74.0080 }
  },
  {
    id: '4',
    name: 'Urban Rooftop Yoga',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800',
    description: 'A rooftop community space offering donation-based yoga classes with a stunning view of the city skyline.',
    category: 'Activities',
    travelTime: '12 mins',
    rating: 4.7,
    location: { lat: 40.7158, lng: -74.0090 }
  },
  {
    id: '5',
    name: 'Vinyl Haven Records',
    image: 'https://images.unsplash.com/photo-1539375665275-f9ad415ef9ac?auto=format&fit=crop&q=80&w=800',
    description: 'A vintage record shop with a curated collection of local artists and rare pressings. Includes a small listening booth.',
    category: 'Culture',
    travelTime: '8 mins',
    rating: 4.6,
    location: { lat: 40.7168, lng: -74.0100 }
  }
];
