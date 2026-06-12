import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { useHostels } from '@/hooks/useHostels';
import HostelCard from '@/components/hostel/HostelCard';
import FilterSidebar from '@/components/hostel/FilterSidebar';
import SearchBar from '@/components/hostel/SearchBar';

export default function ListingsPage() {
  const { filters, filtered, updateFilter, toggleAmenity, resetFilters, total } = useHostels();
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">Browse Hostels</h1>
        <p className="text-gray-500 mt-1">{total} hostels in our directory</p>
      </div>

      {/* Search + mobile filter toggle */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1">
          <SearchBar
            value={filters.search}
            onChange={(v) => updateFilter('search', v)}
          />
        </div>
        <button
          onClick={() => setShowMobileFilter(true)}
          className="lg:hidden flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {(filters.amenities.length > 0 || filters.city || filters.maxPrice < 200) && (
            <span className="bg-brand text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {filters.amenities.length + (filters.city ? 1 : 0) + (filters.maxPrice < 200 ? 1 : 0)}
            </span>
          )}
        </button>
      </div>

      <div className="flex gap-6">
        {/* Desktop sidebar */}
        <div className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24">
            <FilterSidebar
              filters={filters}
              onUpdateFilter={updateFilter}
              onToggleAmenity={toggleAmenity}
              onReset={resetFilters}
              resultCount={filtered.length}
            />
          </div>
        </div>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">🔍</div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">No hostels found</h3>
              <p className="text-gray-500 text-sm mb-4">Try adjusting your filters or search terms</p>
              <button
                onClick={resetFilters}
                className="bg-brand text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-brand-dark transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <p className="text-sm text-gray-500 mb-4">
                Showing <span className="font-semibold text-gray-900">{filtered.length}</span> hostel{filtered.length !== 1 ? 's' : ''}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filtered.map((hostel) => (
                  <HostelCard key={hostel.id} hostel={hostel} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="flex-1 bg-black/50"
            onClick={() => setShowMobileFilter(false)}
          />
          <div className="w-80 max-w-full bg-white overflow-y-auto">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <span className="font-bold text-gray-900">Filters</span>
              <button onClick={() => setShowMobileFilter(false)}>
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-4">
              <FilterSidebar
                filters={filters}
                onUpdateFilter={updateFilter}
                onToggleAmenity={toggleAmenity}
                onReset={() => { resetFilters(); setShowMobileFilter(false); }}
                resultCount={filtered.length}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
