'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Phone, X, Sparkles } from 'lucide-react';

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show modal after a short delay when page loads
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-xl p-0 overflow-hidden border-4 border-orange-400">
        {/* Close button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute right-4 top-4 z-50 rounded-full bg-white/90 p-2 hover:bg-white transition-all shadow-lg"
        >
          <X className="h-5 w-5 text-gray-600" />
        </button>

        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 p-8 text-white text-center">
          <Sparkles className="w-16 h-16 mx-auto mb-4 animate-pulse" />
          <h2 className="text-4xl font-bold mb-3">Welcome to FLIGHTOFAIR!</h2>
          <p className="text-xl font-semibold">Exclusive Deals Just a Call Away</p>
        </div>

        {/* Content */}
        <div className="p-8 bg-white">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              Get Instant Access to Unpublished Fares
            </h3>
            <p className="text-gray-600 text-lg">
              Call our travel experts now and save up to <span className="text-orange-600 font-bold">60%</span> on your next flight!
            </p>
          </div>

          {/* Benefits */}
          <div className="bg-blue-50 rounded-xl p-6 mb-6">
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="font-semibold">Lowest Price Guarantee</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="font-semibold">24/7 Expert Assistance</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="font-semibold">Exclusive Group Discounts</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span className="font-semibold">Last-Minute Deals Available</span>
              </li>
            </ul>
          </div>

          {/* CTA Button */}
          <a href="tel:+18667546094" className="block">
            <Button className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-6 text-xl rounded-full shadow-2xl hover:shadow-3xl transition-all hover:scale-105">
              <Phone className="w-6 h-6 mr-3" />
              Call Now: +1-866-754-6094
            </Button>
          </a>

          <p className="text-center text-sm text-gray-500 mt-4">
            Or continue browsing to search for flights
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}