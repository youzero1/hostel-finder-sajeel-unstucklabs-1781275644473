export type Amenity =
  | 'WiFi'
  | 'Kitchen'
  | 'Locker'
  | 'Bar'
  | 'Pool'
  | 'Laundry'
  | 'Tours'
  | 'Breakfast'
  | 'AC'
  | 'Parking';

export type RoomType = 'Dorm' | 'Private' | 'Mixed';

export interface Hostel {
  id: string;
  name: string;
  city: string;
  country: string;
  description: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  currency: string;
  amenities: Amenity[];
  roomTypes: RoomType[];
  tags: string[];
  isFeatured: boolean;
}

export type SortOption = 'rating' | 'price_asc' | 'price_desc' | 'reviews';
