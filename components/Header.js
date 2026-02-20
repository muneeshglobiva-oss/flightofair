'use client';

import { Plane, Phone } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function Header() {
  const router = useRouter();
  
  return (
    <header className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-4 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => router.push('/')}
          >
            <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg mr-3">
              <Plane className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">FLIGHTOFAIR</h1>
              <p className="text-xs text-cyan-100">Your Budget Travel Partner</p>
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="/" className="hover:text-cyan-200 transition-colors font-medium">Home</a>
            <a href="/about" className="hover:text-cyan-200 transition-colors font-medium">About Us</a>
            <a href="/deals" className="hover:text-cyan-200 transition-colors font-medium">Flight Deals</a>
            <a href="/last-minute-flights" className="hover:text-cyan-200 transition-colors font-medium">Last Minute</a>
            <a href="/contact" className="hover:text-cyan-200 transition-colors font-medium">Contact</a>
          </nav>
          
          {/* Phone CTA */}
          <a href="tel:+18667546094" className="flex items-center gap-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 py-2 rounded-full transition-all">
            <Phone className="w-5 h-5" />
            <span className="hidden lg:inline font-semibold">+1-866-754-6094</span>
          </a>
        </div>
      </div>
    </header>
  );
}