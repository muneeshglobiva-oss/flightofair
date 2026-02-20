'use client';

import { Plane, Phone, Mail, MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Footer() {
  const router = useRouter();
  
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-4">
              <div className="bg-white/10 backdrop-blur-sm p-2 rounded-lg mr-3">
                <Plane className="w-8 h-8 text-cyan-400" />
              </div>
              <div>
                <span className="text-2xl font-bold">FLIGHTOFAIR</span>
                <p className="text-xs text-cyan-200">Budget Travel Made Easy</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Your trusted meta search engine for finding cheap flight tickets and best airfare deals worldwide.
            </p>
            <div className="space-y-2">
              <a href="tel:+18667546094" className="flex items-center gap-2 text-cyan-300 hover:text-cyan-200">
                <Phone className="w-4 h-4" />
                <span className="font-semibold">+1-866-754-6094</span>
              </a>
              <a href="mailto:support@flightofair.com" className="flex items-center gap-2 text-cyan-300 hover:text-cyan-200">
                <Mail className="w-4 h-4" />
                <span>support@flightofair.com</span>
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-cyan-300">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/" className="hover:text-cyan-300 transition-colors">Home</a></li>
              <li><a href="/about" className="hover:text-cyan-300 transition-colors">About Us</a></li>
              <li><a href="/search-results" className="hover:text-cyan-300 transition-colors">Search Flights</a></li>
              <li><a href="/contact" className="hover:text-cyan-300 transition-colors">Contact Us</a></li>
              <li><a href="/faq" className="hover:text-cyan-300 transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          {/* Popular Routes */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-cyan-300">Popular Routes</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/cheap-flights-new-york" className="hover:text-cyan-300 transition-colors">Cheap Flights to New York</a></li>
              <li><a href="/cheap-flights-los-angeles" className="hover:text-cyan-300 transition-colors">Cheap Flights to Los Angeles</a></li>
              <li><a href="/cheap-flights-london" className="hover:text-cyan-300 transition-colors">Cheap Flights to London</a></li>
              <li><a href="/cheap-flights-dubai" className="hover:text-cyan-300 transition-colors">Cheap Flights to Dubai</a></li>
              <li><a href="/cheap-flights-paris" className="hover:text-cyan-300 transition-colors">Cheap Flights to Paris</a></li>
            </ul>
          </div>
          
          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-cyan-300">Our Services</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/deals" className="hover:text-cyan-300 transition-colors">Flight Deals</a></li>
              <li><a href="/last-minute-flights" className="hover:text-cyan-300 transition-colors">Last Minute Flights</a></li>
              <li><a href="/group-bookings" className="hover:text-cyan-300 transition-colors">Group Bookings</a></li>
              <li><a href="/premium-economy" className="hover:text-cyan-300 transition-colors">Premium Economy</a></li>
              <li><a href="/price-alerts" className="hover:text-cyan-300 transition-colors">Price Alerts</a></li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; 2025 FLIGHTOFAIR.com - All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="/privacy-policy" className="hover:text-cyan-300 transition-colors">Privacy Policy</a>
              <a href="/terms-conditions" className="hover:text-cyan-300 transition-colors">Terms & Conditions</a>
              <a href="/cancellation-policy" className="hover:text-cyan-300 transition-colors">Cancellation Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}