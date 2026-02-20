'use client';

import SearchWidget from './SearchWidget';

export default function Hero() {
  return (
    <div className="relative min-h-[650px] flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-700">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}></div>
        </div>
      </div>
      
      {/* Animated gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="text-center text-white mb-8">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-4 drop-shadow-lg">
            Find Cheap Flight Tickets
          </h1>
          <p className="text-2xl md:text-3xl mb-2 font-light">
            Budget-Friendly Airfare & Best Deals
          </p>
          <p className="text-lg md:text-xl opacity-95 max-w-2xl mx-auto">
            Compare prices from multiple airlines and save on your next trip
          </p>
        </div>
        
        {/* Search Widget */}
        <div className="max-w-6xl mx-auto">
          <SearchWidget />
        </div>
      </div>
    </div>
  );
}