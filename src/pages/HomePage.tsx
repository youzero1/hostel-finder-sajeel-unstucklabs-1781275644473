import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Shield, Smile } from 'lucide-react';
import { hostels } from '@/lib/data';
import HostelCard from '@/components/hostel/HostelCard';

export default function HomePage() {
  const featured = hostels.filter((h) => h.isFeatured);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-orange-500 to-orange-600 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.4\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-4">
              Find Your Perfect<br />Budget Stay
            </h1>
            <p className="text-orange-100 text-lg md:text-xl mb-8 leading-relaxed">
              Discover amazing hostels around the world. Connect with fellow travelers, explore new cities, and make memories that last a lifetime.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/listings"
                className="inline-flex items-center justify-center gap-2 bg-white text-orange-500 font-bold px-6 py-3 rounded-xl hover:bg-orange-50 transition-colors text-base"
              >
                Browse Hostels
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-3xl font-extrabold text-brand">10+</div>
              <div className="text-sm text-gray-500 mt-1">Hostels Listed</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-brand">10</div>
              <div className="text-sm text-gray-500 mt-1">Cities</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-brand">11K+</div>
              <div className="text-sm text-gray-500 mt-1">Reviews</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">Featured Hostels</h2>
            <p className="text-gray-500 mt-1">Hand-picked top-rated stays from around the world</p>
          </div>
          <Link
            to="/listings"
            className="hidden sm:flex items-center gap-1 text-brand font-semibold text-sm hover:underline"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((hostel) => (
            <HostelCard key={hostel.id} hostel={hostel} />
          ))}
        </div>
        <div className="mt-6 sm:hidden text-center">
          <Link to="/listings" className="inline-flex items-center gap-1 text-brand font-semibold text-sm">
            View all hostels <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Why HostelHub */}
      <section className="bg-orange-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 text-center mb-10">
            Why HostelHub?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-brand rounded-2xl text-white mb-4">
                <Globe className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Worldwide Coverage</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Hostels in every corner of the globe, from Bangkok to Barcelona.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-brand rounded-2xl text-white mb-4">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Verified Listings</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Real reviews from real travelers. No fake ratings, ever.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-14 h-14 bg-brand rounded-2xl text-white mb-4">
                <Smile className="w-7 h-7" />
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-2">Best Price Guarantee</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                We show the best available prices. No hidden fees.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
