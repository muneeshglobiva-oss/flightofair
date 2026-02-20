'use client';

import SearchWidget from './SearchWidget';

export default function Hero() {
  return (
    <div className="relative h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop)',
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center text-white mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            Find Your Perfect Flight
          </h1>
          <p className="text-xl md:text-2xl mb-2">
            Exclusive deals on flights worldwide
          </p>
          <p className="text-lg opacity-90">
            Compare prices and book with confidence
          </p>
        </div>
        
        {/* Search Widget */}
        <div className="max-w-5xl mx-auto">
          <SearchWidget />
        </div>
      </div>
    </div>
  );
}