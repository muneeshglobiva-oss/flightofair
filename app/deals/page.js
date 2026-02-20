'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SearchWidget from '@/components/SearchWidget';
import { Card, CardContent } from '@/components/ui/card';
import { Tag, Gift, Percent, Phone } from 'lucide-react';

export const metadata = {
  title: 'Flight Deals & Discounts - Cheap Airfare Offers | FLIGHTOFAIR',
  description: 'Discover exclusive flight deals, discounts, and special offers on FLIGHTOFAIR.com. Save big on your next trip with our unbeatable airfare deals.',
};

export default function DealsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <section className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Tag className="w-20 h-20 mx-auto mb-4" />
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Exclusive Flight Deals</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Discover amazing discounts and special offers on flights worldwide
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto mb-12">
            <SearchWidget />
          </div>

          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center text-gray-800">Today's Best Flight Deals</h2>
            
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-cyan-300">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Percent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Up to 60% Off</h3>
                  <p className="text-gray-600">Save big on select domestic and international routes</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-purple-300">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Gift className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Special Offers</h3>
                  <p className="text-gray-600">Exclusive deals on premium economy and business class</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-orange-300">
                <CardContent className="p-6">
                  <div className="bg-gradient-to-br from-orange-500 to-red-600 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Tag className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Group Discounts</h3>
                  <p className="text-gray-600">Unpublished fares for group bookings and events</p>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">How to Access Exclusive Deals</h2>
                <div className="space-y-4 text-lg text-gray-700">
                  <p>
                    At <span className="font-bold text-cyan-600">FLIGHTOFAIR.COM</span>, we constantly update our platform with the latest flight deals and discounts. Our meta search engine compares prices from hundreds of airlines to ensure you get the best possible airfare.
                  </p>
                  <ul className="space-y-3 ml-6">
                    <li className="flex items-start gap-3">
                      <span className="bg-cyan-100 text-cyan-700 font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">1</span>
                      <span>Search for your desired route using our search widget</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-purple-100 text-purple-700 font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">2</span>
                      <span>Browse through multiple airline options and prices</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="bg-blue-100 text-blue-700 font-bold w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-1">3</span>
                      <span>Contact our team for exclusive unpublished fares</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-orange-600 via-pink-600 to-purple-600 text-white shadow-2xl">
              <CardContent className="p-8 text-center">
                <h3 className="text-3xl font-bold mb-4">Unlock Hidden Deals</h3>
                <p className="text-xl mb-6">Call now to access unpublished fares and special discounts</p>
                <a 
                  href="tel:+18667546094"
                  className="inline-flex items-center gap-2 bg-white text-purple-700 font-bold px-8 py-4 rounded-full text-xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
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