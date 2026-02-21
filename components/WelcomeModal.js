'use client';

import { useState, useEffect } from 'react';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { X, Phone, Sparkles } from 'lucide-react';

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show modal immediately when DOM loads
    setIsOpen(true);
  }, []);

  const handleModalClick = (e) => {
    // Don't trigger call if clicking the close button
    if (e.target.closest('.close-button')) {
      return;
    }
    // Trigger phone call
    window.location.href = 'tel:+18667546094';
  };

  const handleClose = (e) => {
    e.stopPropagation();
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent 
        className="sm:max-w-md w-[95vw] p-0 overflow-hidden border-4 border-orange-400 cursor-pointer"
        onClick={handleModalClick}
      >
        {/* Close button */}
        <button
          onClick={handleClose}
          className="close-button absolute right-3 top-3 z-50 rounded-full bg-white/95 p-2 hover:bg-white transition-colors shadow-lg"
        >
          <X className="h-5 w-5 text-gray-600" />
        </button>

        {/* Header with gradient */}
        <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 p-6 sm:p-8 text-white text-center">
          <Sparkles className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-3 sm:mb-4 animate-pulse" />
          <h2 className="text-2xl sm:text-4xl font-bold mb-2 sm:mb-3">Welcome to FLIGHTOFAIR!</h2>
          <p className="text-base sm:text-xl font-semibold">Exclusive Deals Just a Call Away</p>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-8 bg-white">
          <div className="text-center mb-4 sm:mb-6">
            <h3 className="text-lg sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-3">
              Get Instant Access to Unpublished Fares
            </h3>
            <p className="text-sm sm:text-lg text-gray-600">
              Call our travel experts now and save up to <span className="text-orange-600 font-bold">60%</span> on your next flight!
            </p>
          </div>

          {/* Benefits */}
          <div className="bg-blue-50 rounded-xl p-4 sm:p-6 mb-4 sm:mb-6">
            <ul className="space-y-2 sm:space-y-3 text-gray-700 text-sm sm:text-base">
              <li className="flex items-center gap-2 sm:gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                <span className="font-semibold">Lowest Price Guarantee</span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                <span className="font-semibold">24/7 Expert Assistance</span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                <span className="font-semibold">Exclusive Group Discounts</span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full flex-shrink-0"></div>
                <span className="font-semibold">Last-Minute Deals Available</span>
              </li>
            </ul>
          </div>

          {/* CTA Phone Number - Large and Prominent */}
          <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold py-4 sm:py-6 px-4 text-center rounded-full shadow-2xl mb-3 sm:mb-4">
            <Phone className="w-6 h-6 sm:w-7 sm:h-7 mx-auto mb-2" />
            <div className="text-2xl sm:text-3xl font-bold">+1-866-754-6094</div>
            <p className="text-xs sm:text-sm mt-2 opacity-90">Tap anywhere to call now</p>
          </div>

          <p className="text-center text-xs sm:text-sm text-gray-500">
            Or tap X to browse and search flights
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}