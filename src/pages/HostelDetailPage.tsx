import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Star, Users, MessageSquare } from 'lucide-react';
import { hostels } from '@/lib/data';
import { formatPrice, getRatingColor, getRatingLabel } from '@/lib/utils';
import AmenityBadge from '@/components/hostel/AmenityBadge';
import { Amenity } from '@/types';

export default function HostelDetailPage() {
  const { id } = useParams<{ id: string }>();
  const hostel = hostels.find((h) => h.id === id);

  if (!hostel) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="text-5xl mb-4">😕</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Hostel Not Found</h2>
        <p className="text-gray-500 mb-6">The hostel you're looking for doesn't exist.</p>
        <Link
          to="/listings"
          className="inline-flex items-center gap-2 bg-brand text-white px-5 py-2.5 rounded-xl font-medium hover:bg-brand-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Listings
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/listings"
        className="inline-flex items-center gap-2 text-gray-500 hover:text-brand transition-colors text-sm mb-6"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Listings
      </Link>

      {/* Hero Image */}
      <div className="relative rounded-2xl overflow-hidden h-64 md:h-96 mb-6">
        <img
          src={hostel.imageUrl}
          alt={hostel.name}
          className="w-full h-full object-cover"
        />
        {hostel.isFeatured && (
          <span className="absolute top-4 left-4 bg-brand text-white text-sm font-semibold px-3 py-1 rounded-full">
            Featured
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title & Location */}
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
              <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">{hostel.name}</h1>
              <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white font-bold ${getRatingColor(hostel.rating)}`}>
                <Star className="w-4 h-4 fill-white" />
                {hostel.rating.toFixed(1)}
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-gray-500">
              <MapPin className="w-4 h-4" />
              <span>{hostel.city}, {hostel.country}</span>
            </div>
          </div>

          {/* Rating Summary */}
          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-4">
            <div className={`text-4xl font-extrabold text-white px-4 py-2 rounded-xl ${getRatingColor(hostel.rating)}`}>
              {hostel.rating.toFixed(1)}
            </div>
            <div>
              <div className="font-bold text-gray-900 text-lg">{getRatingLabel(hostel.rating)}</div>
              <div className="flex items-center gap-1 text-gray-500 text-sm">
                <MessageSquare className="w-4 h-4" />
                {hostel.reviewCount.toLocaleString()} reviews
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h2 className="font-bold text-gray-900 text-lg mb-2">About this hostel</h2>
            <p className="text-gray-600 leading-relaxed">{hostel.description}</p>
          </div>

          {/* Tags */}
          <div>
            <h2 className="font-bold text-gray-900 text-lg mb-3">Vibe</h2>
            <div className="flex flex-wrap gap-2">
              {hostel.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Amenities */}
          <div>
            <h2 className="font-bold text-gray-900 text-lg mb-3">Amenities</h2>
            <div className="flex flex-wrap gap-2">
              {hostel.amenities.map((amenity) => (
                <AmenityBadge key={amenity} amenity={amenity as Amenity} />
              ))}
            </div>
          </div>

          {/* Room Types */}
          <div>
            <h2 className="font-bold text-gray-900 text-lg mb-3">Room Types</h2>
            <div className="flex flex-wrap gap-2">
              {hostel.roomTypes.map((type) => (
                <span
                  key={type}
                  className="flex items-center gap-1.5 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-semibold"
                >
                  <Users className="w-4 h-4" />
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Booking Card */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 bg-white border border-gray-200 rounded-2xl shadow-sm p-5">
            <div className="mb-4">
              <span className="text-3xl font-extrabold text-gray-900">
                {formatPrice(hostel.pricePerNight, hostel.currency)}
              </span>
              <span className="text-gray-500 text-sm"> / night</span>
            </div>

            <div className="space-y-3 mb-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Rating</span>
                <span className="font-semibold text-gray-900">{getRatingLabel(hostel.rating)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Reviews</span>
                <span className="font-semibold text-gray-900">{hostel.reviewCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Location</span>
                <span className="font-semibold text-gray-900">{hostel.city}</span>
              </div>
            </div>

            <button className="w-full bg-brand text-white font-bold py-3 rounded-xl hover:bg-brand-dark transition-colors text-base">
              Check Availability
            </button>
            <p className="text-center text-xs text-gray-400 mt-2">No reservation fee</p>
          </div>
        </div>
      </div>
    </div>
  );
}
