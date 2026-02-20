'use client';

import { Phone, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CallBanner() {
  return (
    <section className="bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left Side - Message */}
          <div className="flex items-center gap-4 text-white">
            <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full">
              <Sparkles className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-1">
                Call Now for Better Fares & Exclusive Discounts!
              </h3>
              <p className="text-lg text-white/90">
                Our travel experts can save you up to 60% on select routes
              </p>
            </div>
          </div>
          
          {/* Right Side - CTA Button */}
          <a 
            href="tel:+18667546094"
            className="flex-shrink-0"
          >
            <Button className="bg-white text-orange-600 hover:bg-gray-100 font-bold px-8 py-6 text-xl rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-105 flex items-center gap-3">
              <Phone className="w-6 h-6" />
              <span>+1-866-754-6094</span>
            </Button>
          </a>
        </div>
      </div>
    </section>
  );
}