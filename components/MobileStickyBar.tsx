import React from 'react';
import { Phone, MapPin } from 'lucide-react';
import { PHONE_HREF, MAP_LINK } from '../constants';

const MobileStickyBar: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-40 flex pb-safe-area">
      <a 
        href={PHONE_HREF}
        className="flex-1 flex flex-col items-center justify-center py-3 bg-brand-coral text-white active:bg-red-600 transition-colors"
      >
        <Phone className="w-5 h-5 mb-1" />
        <span className="text-xs font-bold uppercase tracking-wider">Call Now</span>
      </a>
      <div className="w-px bg-white/20"></div>
      <a 
        href={MAP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center py-3 bg-brand-teal text-white active:bg-teal-700 transition-colors"
      >
        <MapPin className="w-5 h-5 mb-1" />
        <span className="text-xs font-bold uppercase tracking-wider">Directions</span>
      </a>
    </div>
  );
};

export default MobileStickyBar;