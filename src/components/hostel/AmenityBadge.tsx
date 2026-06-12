import { Wifi, UtensilsCrossed, Lock, Beer, Waves, WashingMachine, Map, Coffee, Wind, Car } from 'lucide-react';
import { Amenity } from '@/types';
import { cn } from '@/lib/utils';

type AmenityBadgeProps = {
  amenity: Amenity;
  size?: 'sm' | 'md';
};

const iconMap: Record<Amenity, React.ReactNode> = {
  WiFi: <Wifi className="w-4 h-4" />,
  Kitchen: <UtensilsCrossed className="w-4 h-4" />,
  Locker: <Lock className="w-4 h-4" />,
  Bar: <Beer className="w-4 h-4" />,
  Pool: <Waves className="w-4 h-4" />,
  Laundry: <WashingMachine className="w-4 h-4" />,
  Tours: <Map className="w-4 h-4" />,
  Breakfast: <Coffee className="w-4 h-4" />,
  AC: <Wind className="w-4 h-4" />,
  Parking: <Car className="w-4 h-4" />,
};

export default function AmenityBadge({ amenity, size = 'md' }: AmenityBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 bg-gray-100 text-gray-700 rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      )}
    >
      {iconMap[amenity]}
      {amenity}
    </span>
  );
}
