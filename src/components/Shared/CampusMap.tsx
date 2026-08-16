import React from 'react';
import { Store, Navigation, MapPin } from 'lucide-react';

interface CampusMapProps {
  currentStage?: 'preparing' | 'on_the_way' | 'arrived' | 'delivered';
  origin?: string;
  destination?: string;
  showDetailsOverlay?: boolean;
}

export const CampusMap: React.FC<CampusMapProps> = ({
  currentStage = 'on_the_way',
  origin = 'Tech Cafe',
  destination = 'Hostel Kapila / 1',
}) => {
  return (
    <div className="relative w-full h-full min-h-[220px] bg-[#F5F2EA] overflow-hidden select-none rounded-2xl border border-[#E8E4D9] shadow-xs">
      {/* Background Campus Grid & Roads */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 400 240">
        <defs>
          <pattern id="campus-grid" width="30" height="30" patternUnits="userSpaceOnUse">
            <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#EAE5DA" strokeWidth="0.8" />
          </pattern>
          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A5D4E" />
            <stop offset="100%" stopColor="#D4A373" />
          </linearGradient>
          <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#2D342E" floodOpacity="0.18" />
          </filter>
        </defs>

        {/* Base Grid */}
        <rect width="100%" height="100%" fill="url(#campus-grid)" />

        {/* Campus Greenery / Parks */}
        <path d="M 10 20 Q 80 10 100 70 T 30 110 Z" fill="#E2EAD8" opacity="0.85" />
        <path d="M 280 140 Q 360 120 380 190 T 260 220 Z" fill="#E2EAD8" opacity="0.85" />
        <path d="M 240 20 Q 320 30 350 70 T 260 90 Z" fill="#E2EAD8" opacity="0.75" />

        {/* Campus Buildings Geometry */}
        <rect x="25" y="140" width="70" height="50" rx="6" fill="#E6DDD2" opacity="0.8" />
        <text x="60" y="170" fill="#7D6B40" fontSize="8" fontWeight="600" textAnchor="middle">Academic Blk</text>

        <rect x="140" y="20" width="80" height="40" rx="6" fill="#FAEDCD" opacity="0.85" stroke="#E8E4D9" />
        <text x="180" y="44" fill="#4A5D4E" fontSize="8" fontWeight="700" textAnchor="middle">Tech Cafe Hub</text>

        <rect x="290" y="80" width="75" height="50" rx="6" fill="#FAEDCD" opacity="0.85" stroke="#E8E4D9" />
        <text x="327" y="110" fill="#7D6B40" fontSize="8" fontWeight="700" textAnchor="middle">Hostel Kapila</text>

        <rect x="180" y="160" width="60" height="45" rx="6" fill="#E6DDD2" opacity="0.8" />
        <text x="210" y="186" fill="#7D6B40" fontSize="8" fontWeight="600" textAnchor="middle">Library / Admin</text>

        {/* Major Campus Avenues (Warm Cream Roads) */}
        <path d="M 0 110 L 400 110" stroke="#FAF8F3" strokeWidth="18" strokeLinecap="round" />
        <path d="M 170 0 L 170 240" stroke="#FAF8F3" strokeWidth="16" strokeLinecap="round" />
        <path d="M 70 0 L 70 240" stroke="#FAF8F3" strokeWidth="10" strokeLinecap="round" />
        <path d="M 320 0 L 320 240" stroke="#FAF8F3" strokeWidth="12" strokeLinecap="round" />

        {/* Road Center dashes */}
        <path d="M 0 110 L 400 110" stroke="#D5CEBF" strokeWidth="1.5" strokeDasharray="6,6" />
        <path d="M 170 0 L 170 240" stroke="#D5CEBF" strokeWidth="1.5" strokeDasharray="6,6" />

        {/* Active Delivery Route Line */}
        <path
          d="M 175 60 L 175 110 L 320 110 L 320 85"
          fill="none"
          stroke="#FAEDCD"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 175 60 L 175 110 L 320 110 L 320 85"
          fill="none"
          stroke="url(#routeGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="8,4"
          className="animate-pulse"
        />

        {/* Street labels */}
        <text x="220" y="105" fill="#8A867A" fontSize="7" fontWeight="500" letterSpacing="0.5">CAMPUS WAY</text>
        <text x="165" y="190" fill="#8A867A" fontSize="7" fontWeight="500" transform="rotate(-90 165,190)">TECH BOULEVARD</text>

        {/* Tech Cafe Origin Pin */}
        <g transform="translate(175, 45)" filter="url(#shadow)">
          <circle cx="0" cy="0" r="13" fill="#4A5D4E" />
          <circle cx="0" cy="0" r="16" fill="#4A5D4E" opacity="0.3" className="animate-ping" />
        </g>

        {/* Hostel Destination Pin */}
        <g transform="translate(320, 80)" filter="url(#shadow)">
          <circle cx="0" cy="0" r="13" fill="#2D342E" />
          <circle cx="0" cy="0" r="4" fill="#FDFCF7" />
        </g>

        {/* Scooter on the Way (Animated Position) */}
        <g 
          transform={`translate(${currentStage === 'preparing' ? 175 : currentStage === 'delivered' ? 320 : 255}, ${currentStage === 'preparing' ? 55 : 110})`}
          filter="url(#shadow)"
          className="transition-all duration-1000 ease-in-out"
        >
          <circle cx="0" cy="0" r="15" fill="#D4A373" stroke="#FDFCF7" strokeWidth="2.5" />
        </g>
      </svg>

      {/* Origin Pin Icon Tag */}
      <div className="absolute top-4 left-[34%] -translate-x-1/2 flex items-center gap-1 bg-[#FDFCF7]/95 backdrop-blur-xs px-2 py-0.5 rounded-full shadow-xs border border-[#E8E4D9] text-[10px] font-semibold text-[#2D342E] pointer-events-none">
        <Store className="w-3 h-3 text-[#4A5D4E]" />
        <span>{origin}</span>
      </div>

      {/* Destination Pin Icon Tag */}
      <div className="absolute top-12 right-[12%] flex items-center gap-1 bg-[#2D342E]/95 backdrop-blur-xs px-2 py-0.5 rounded-full shadow-xs text-[10px] font-semibold text-[#FDFCF7] pointer-events-none">
        <MapPin className="w-3 h-3 text-[#D4A373]" />
        <span>{destination}</span>
      </div>

      {/* Moving Rider Icon Overlay */}
      <div 
        className="absolute transition-all duration-1000 ease-in-out pointer-events-none"
        style={{
          top: currentStage === 'preparing' ? '28%' : '44%',
          left: currentStage === 'preparing' ? '44%' : currentStage === 'delivered' ? '80%' : '64%',
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div className="w-7 h-7 rounded-full bg-[#D4A373] text-[#2D342E] flex items-center justify-center shadow-md border-2 border-[#FDFCF7]">
          <Navigation className="w-3.5 h-3.5 rotate-45 text-white" />
        </div>
      </div>

      {/* Compass / Zoom helper badge */}
      <div className="absolute top-2 right-2 flex flex-col gap-1">
        <div className="w-6 h-6 rounded-full bg-[#FDFCF7] shadow-xs border border-[#E8E4D9] flex items-center justify-center text-[10px] font-serif font-bold text-[#D4A373]">
          N
        </div>
      </div>

      {/* IIT Bhilai Campus watermark */}
      <div className="absolute bottom-2 left-3 text-[10px] font-medium text-[#8A867A] bg-[#FDFCF7]/85 backdrop-blur-xs px-2 py-0.5 rounded-md border border-[#E8E4D9]/60">
        IIT Bhilai Kutelabhata Campus Map
      </div>
    </div>
  );
};
