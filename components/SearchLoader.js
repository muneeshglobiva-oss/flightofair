'use client';

import { useState } from 'react';
import { Plane } from 'lucide-react';

export default function SearchLoader({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md w-full mx-4">
        <div className="text-center">
          {/* Animated Plane */}
          <div className="relative h-24 mb-6">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="animate-bounce">
                <Plane className="w-16 h-16 text-cyan-600 transform rotate-45" />
              </div>
            </div>
            {/* Animated circles */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 border-4 border-cyan-200 rounded-full animate-ping"></div>
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 border-4 border-purple-200 rounded-full animate-pulse"></div>
            </div>
          </div>

          {/* Loading Text */}
          <h3 className="text-2xl font-bold text-gray-800 mb-2">
            Searching for Best Deals...
          </h3>
          <p className="text-gray-600 mb-6">
            Finding the lowest fares across multiple airlines
          </p>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <div className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 animate-pulse rounded-full"></div>
          </div>

          {/* Loading Messages */}
          <div className="mt-6 space-y-2 text-sm text-gray-500">
            <p className="animate-pulse">✓ Checking availability...</p>
            <p className="animate-pulse delay-100">✓ Comparing prices...</p>
            <p className="animate-pulse delay-200">✓ Finding best deals...</p>
          </div>
        </div>
      </div>
    </div>
  );
}