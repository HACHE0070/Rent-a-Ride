export type PackageTier = 'standard' | 'premium';

export interface PackageOption {
  id: PackageTier;
  name: string;
  description: string;
  pricePerPerson: number; // in local currency, e.g., MAD or USD
  includes: string[];
}

export interface Trip {
  id: string;
  title: string;
  subtitle?: string;
  location: string;
  countryCode?: string; // ISO alpha-2
  heroImageUrl: string;
  gallery: string[];
  durationDays: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  tags: string[];
  highlights: string[];
  packages: PackageOption[];
  shortDescription: string;
  itinerary?: Array<{ day: number; title: string; description: string }>;
}

export const seedTrips: Trip[] = [
  {
    id: 'dakhla-sahara-escape',
    title: 'Dakhla Desert & Lagoon Escape',
    subtitle: 'Kitesurf paradise meets Sahara serenity',
    location: 'Dakhla, Western Sahara, Morocco',
    countryCode: 'MA',
    heroImageUrl:
      'https://images.unsplash.com/photo-1518737572841-1f9650163a43?q=80&w=2060&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?q=80&w=1887&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549880338-57b1967f2777?q=80&w=1887&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1887&auto=format&fit=crop'
    ],
    durationDays: 5,
    difficulty: 'easy',
    tags: ['desert', 'lagoon', 'adventure', 'relax'],
    highlights: [
      'Sunset in the Sahara dunes',
      'Kitesurf sessions in Dakhla lagoon',
      'Campfire Berber night with stars',
      'Seafood tasting at the oyster farm'
    ],
    packages: [
      {
        id: 'standard',
        name: 'Standard',
        description: 'Comfortable riad stays and guided highlights',
        pricePerPerson: 699,
        includes: ['4 nights accommodation', 'Daily breakfast', 'Guided desert tour', 'Airport transfers']
      },
      {
        id: 'premium',
        name: 'Premium',
        description: 'Boutique camps, private guide, and lagoon activities',
        pricePerPerson: 1099,
        includes: ['4 nights boutique', 'All breakfasts + 2 dinners', 'Private 4x4 desert tour', 'Kitesurf session']
      }
    ],
    shortDescription:
      'Discover Dakhla’s world-class lagoon and the tranquility of the Sahara with curated experiences tailored to you.',
    itinerary: [
      { day: 1, title: 'Arrival & Lagoon Views', description: 'Arrive in Dakhla, sunset walk by the lagoon.' },
      { day: 2, title: 'Kitesurf or Chill', description: 'Optional kitesurf session or spa day overlooking the bay.' },
      { day: 3, title: 'Sahara Desert Camp', description: '4x4 into dunes, golden hour photos, campfire dinner.' },
      { day: 4, title: 'Oyster Farm & Local Flavors', description: 'Taste the freshest oysters and seafood on the water.' },
      { day: 5, title: 'Goodbye Dakhla', description: 'Morning stroll and airport transfer.' }
    ]
  }
];
