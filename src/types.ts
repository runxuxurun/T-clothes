export type Category = 'Dresses' | 'Jackets' | 'Tops' | 'Bottoms' | 'Accessories';

export interface Measurement {
  label: string;
  value: string;
  note?: string;
}

export interface TryOn {
  available: boolean;
  modelImage?: string;
  note?: string;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  price: number;
  currency: 'USD';
  category: Category;
  sizeLabel: string | null;
  condition: 'Excellent' | 'Good' | 'Fair';
  colors: string[];
  tags: string[];
  material?: string;
  measurements?: Measurement[];
  fitNote?: string;
  flaws?: string[];
  description: string;
  images: string[];
  sold: boolean;
  stockUnknown: boolean;
  updatedAt: string;
  distanceMi: number;
  tryOn: TryOn;
  isDemo: boolean;
}

export interface Store {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  address: string;
  city: string;
  coordinates: { lat: number; lng: number };
  hours: { days: string; hours: string }[];
  phone?: string;
  instagram?: string;
  mapsUrl: string;
  distanceMi: number;
  avatar: string;
  isDemo: boolean;
}

export interface UserProfile {
  name: string;
  handle: string;
  avatar: string;
  bio: string;
  size: string;
  budget: string;
  styles: string[];
  distance: string;
  savedLooks: string[];
  following: string[];
}
