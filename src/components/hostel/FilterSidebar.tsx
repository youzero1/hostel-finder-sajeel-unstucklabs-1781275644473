import { X, RotateCcw } from 'lucide-react';
import { FilterState } from '@/hooks/useHostels';
import { cities, allAmenities } from '@/lib/data';
import { SortOption } from '@/types';
import { cn } from '@/lib/utils';

type FilterSidebarProps = {
  filters: FilterState;
  onUpdateFilter: (key: keyof FilterState, value: any) => void;
  onToggleAmenity: (amenity: string) => void;
  onReset: () => void;
  resultCount: number;
};

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'rating', label: 'Top Rated' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'reviews', label: 'Most Reviewed' },
];

export default function FilterSidebar({
  filters,
  onUpdateFilter,
  onToggleAmenity,
  onReset,
  resultCount,
}: FilterSidebarProps) {
  return (
    <aside className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-bold text-gray-900 text-base">Filters</h2>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs text-gray-500 hover:text-brand transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
        <select
          value={filters.sortBy}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            onUpdateFilter('sortBy', e.target.value as SortOption)
          }
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand"
        >
          {sortOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* City */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
        <select
          value={filters.city}
          onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
            onUpdateFilter('city', e.target.value)
          }
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand"
        >
          <option value="">All Cities</option>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </div>

      {/* Max Price */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Max Price: <span className="text-brand font-bold">
            {filters.maxPrice < 200 ? `$${filters.maxPrice}` : 'Any'}
          </span>
        </label>
        <input
          type="range"
          min={5}
          max={200}
          step={5}
          value={filters.maxPrice}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            onUpdateFilter('maxPrice', Number(e.target.value))
          }
          className="w-full accent-orange-500"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>$5</span>
          <span>Any</span>
        </div>
      </div>

      {/* Amenities */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Amenities</label>
        <div className="space-y-2">
          {allAmenities.map((amenity) => (
            <label key={amenity} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.amenities.includes(amenity)}
                onChange={() => onToggleAmenity(amenity)}
                className="rounded accent-orange-500"
              />
              <span className="text-sm text-gray-700">{amenity}</span>
              {filters.amenities.includes(amenity) && (
                <X className="w-3 h-3 text-brand ml-auto" />
              )}
            </label>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-gray-100">
        <p className="text-sm text-gray-500">
          <span className="font-bold text-gray-900">{resultCount}</span> hostel{resultCount !== 1 ? 's' : ''} found
        </p>
      </div>
    </aside>
  );
}
