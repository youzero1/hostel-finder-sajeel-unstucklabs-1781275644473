import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-white font-bold text-lg">
            <MapPin className="w-5 h-5 text-brand" />
            <span>HostelHub</span>
          </Link>
          <p className="text-sm text-center">
            © {new Date().getFullYear()} HostelHub. Find your perfect budget stay.
          </p>
          <div className="flex gap-4 text-sm">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <Link to="/listings" className="hover:text-white transition-colors">Browse</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
