'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchWidget from '@/components/SearchWidget';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Zap, TrendingDown, Bell, Phone } from 'lucide-react';

export const metadata = {
  title: 'Last Minute Flight Deals - Cheap Last Minute Airfare | FLIGHTOFAIR',
  description: 'Find amazing last-minute flight deals without paying extra. Book cheap last-minute flights with FLIGHTOFAIR.com and save on your spontaneous travel.',
};

export default function LastMinuteFlightsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <section className="bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Zap className="w-20 h-20 mx-auto mb-4" />
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Last Minute Flight Deals</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Book last-minute flights at incredible prices - No extra charges!
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto mb-12">
            <SearchWidget />
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Last-Minute Travel Made Easy</h2>
                <div className="space-y-4 text-lg text-gray-700">
                  <p>
                    Need to book a flight at the last minute? At <span className="font-bold text-cyan-600">FLIGHTOFAIR.COM</span>, travelers can avail flight tickets at the last minute with ease without any extra charges.
                  </p>
                  <p>
                    In addition, we provide discounts and special offers, where travelers can fly affordably at the last minute too. Our meta search engine compares hundreds of airlines to find you the best last-minute deals.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-orange-500 to-pink-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Instant Booking</h3>
                  <p className="text-gray-600">Book last-minute flights in seconds with our fast search engine</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <TrendingDown className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Best Prices</h3>
                  <p className="text-gray-600">No hidden fees or extra charges for last-minute bookings</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Bell className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Deal Alerts</h3>
                  <p className="text-gray-600">Get notified about flash sales and last-minute offers</p>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white shadow-2xl">
              <CardContent className="p-8 text-center">
                <h3 className="text-3xl font-bold mb-4">Need Help Finding Last-Minute Flights?</h3>
                <p className="text-xl mb-6">Our experts are standing by to help you 24/7</p>
                <a 
                  href="tel:+18667546094"
                  className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-full text-xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
                >
                  <Phone className="w-6 h-6" />
                  +1-866-754-6094
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}