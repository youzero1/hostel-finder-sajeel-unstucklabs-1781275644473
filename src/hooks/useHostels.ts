import { useState, useMemo } from 'react';
import { hostels } from '@/lib/data';
import { Hostel, SortOption } from '@/types';

export interface FilterState {
  search: string;
  city: string;
  maxPrice: number;
  amenities: string[];
  sortBy: SortOption;
}

const DEFAULT_MAX_PRICE = 200;

export function useHostels() {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    city: '',
    maxPrice: DEFAULT_MAX_PRICE,
    amenities: [],
    sortBy: 'rating',
  });

  const filtered = useMemo<Hostel[]>(() => {
    let result = [...hostels];

    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (h) =>
          h.name.toLowerCase().includes(q) ||
          h.city.toLowerCase().includes(q) ||
          h.country.toLowerCase().includes(q) ||
          h.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (filters.city) {
      result = result.filter((h) => h.city === filters.city);
    }

    if (filters.maxPrice < DEFAULT_MAX_PRICE) {
      result = result.filter((h) => h.pricePerNight <= filters.maxPrice);
    }

    if (filters.amenities.length > 0) {
      result = result.filter((h) =>
        filters.amenities.every((a) => h.amenities.includes(a as any))
      );
    }

    switch (filters.sortBy) {
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'price_asc':
        result.sort((a, b) => a.pricePerNight - b.pricePerNight);
        break;
      case 'price_desc':
        result.sort((a, b) => b.pricePerNight - a.pricePerNight);
        break;
      case 'reviews':
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return result;
  }, [filters]);

  function updateFilter<K extends keyof FilterState>(key: K, value: FilterState[K]) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function toggleAmenity(amenity: string) {
    setFilters((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  }

  function resetFilters() {
    setFilters({ search: '', city: '', maxPrice: DEFAULT_MAX_PRICE, amenities: [], sortBy: 'rating' });
  }

  return { filters, filtered, updateFilter, toggleAmenity, resetFilters, total: hostels.length };
}
