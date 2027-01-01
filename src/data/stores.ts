import type { Store } from '../types';
import storeAvatar from '../assets/store-avatar.jpg';

export const stores: Store[] = [
  {
    id: 'studio-archive',
    name: 'Studio Archive',
    tagline: 'Curated denim & 90s staples',
    description:
      'Small-batch vintage denim and 90s staples, hand-picked for Davis students. One-of-one pieces, measured flat and photographed in-store.',
    address: 'Downtown Davis, CA',
    city: 'Davis, CA',
    coordinates: { lat: 38.5442, lng: -121.7402 },
    hours: [{ days: 'Tue – Sun', hours: '11:00 – 19:00' }],
    phone: '(530) 000-0000',
    instagram: '@studioarchive.davis',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Studio+Archive+vintage+Davis+CA',
    distanceMi: 1.2,
    avatar: storeAvatar,
    isDemo: true,
  },
  {
    id: 'yesterday-vintage',
    name: 'Yesterday Vintage',
    tagline: 'Y2K, streetwear & dresses',
    description:
      'A nostalgic rack-to-rack spot for Y2K streetwear, slip dresses and campus-street staples. Inventory changes every week.',
    address: 'Downtown Davis, CA',
    city: 'Davis, CA',
    coordinates: { lat: 38.5454, lng: -121.7408 },
    hours: [{ days: 'Mon – Sat', hours: '10:00 – 20:00' }],
    phone: '(530) 000-0001',
    instagram: '@yesterdayvintage',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Yesterday+Vintage+Davis+CA',
    distanceMi: 0.8,
    avatar: storeAvatar,
    isDemo: true,
  },
  {
    id: 'thrift-house',
    name: 'Thrift House',
    tagline: 'Everything by the rack',
    description:
      'An everything-by-the-rack thrift shop with deep inventory and fair prices. Photos are a concept preview; call ahead to confirm a piece.',
    address: 'East Davis, CA',
    city: 'Davis, CA',
    coordinates: { lat: 38.5435, lng: -121.7372 },
    hours: [{ days: 'Daily', hours: '10:00 – 21:00' }],
    phone: '(530) 000-0002',
    instagram: '@thrifthouse.davis',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Thrift+House+Davis+CA',
    distanceMi: 2.1,
    avatar: storeAvatar,
    isDemo: true,
  },
];

export const getStore = (id: string): Store | undefined =>
  stores.find((store) => store.id === id);
