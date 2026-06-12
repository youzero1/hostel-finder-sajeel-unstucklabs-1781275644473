import { Link } from 'react-router-dom';
import { MapPin, Star, Users, Wifi } from 'lucide-react';
import { Hostel } from '@/types';
import { formatPrice, getRatingColor, getRatingLabel } from '@/lib/utils';
import { cn } from '@/lib/utils';

type HostelCardProps = {
  hostel: Hostel;
};

export default function HostelCard({ hostel }: HostelCardProps) {
  return (
    <Link
      to={`/hostel/${hostel.id}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col"
    >
      <div className="relative overflow-hidden h-48">
        <img
          src={hostel.imageUrl}
          alt={hostel.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {hostel.isFeatured && (
          <span className="absolute top-3 left-3 bg-brand text-white text-xs font-semibold px-2 py-1 rounded-full">
            Featured
          </span>
        )}
        <div className="absolute bottom-3 right-3">
          <div className={cn('flex items-center gap-1 px-2 py-1 rounded-lg text-white text-sm font-bold', getRatingColor(hostel.rating))}>
            <Star className="w-3 h-3 fill-white" />
            {hostel.rating.toFixed(1)}
          </div>
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-bold text-gray-900 text-base leading-tight group-hover:text-brand transition-colors">
            {hostel.name}
          </h3>
        </div>

        <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span>{hostel.city}, {hostel.country}</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {hostel.tags.map((tag) => (
            <span key={tag} className="bg-orange-50 text-orange-600 text-xs px-2 py-0.5 rounded-full font-medium">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500 mb-4">
          {hostel.amenities.slice(0, 3).map((a) => (
            <span key={a} className="flex items-center gap-1">
              {a === 'WiFi' && <Wifi className="w-3 h-3" />}
              {a === 'Dorm' && <Users className="w-3 h-3" />}
              {a}
            </span>
          ))}
          {hostel.amenities.length > 3 && (
            <span className="text-gray-400">+{hostel.amenities.length - 3} more</span>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              {formatPrice(hostel.pricePerNight, hostel.currency)}
            </span>
            <span className="text-gray-500 text-sm"> / night</span>
          </div>
          <div className="text-right">
            <div className="text-xs font-semibold text-gray-700">{getRatingLabel(hostel.rating)}</div>
            <div className="text-xs text-gray-400">{hostel.reviewCount.toLocaleString()} reviews</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
