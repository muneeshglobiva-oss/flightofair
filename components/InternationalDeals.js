'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { internationalDeals } from '@/lib/flightData';
import { Plane, ArrowRight, Globe } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function InternationalDeals() {
  const router = useRouter();
  
  const handleDealClick = (deal) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const departDate = tomorrow.toISOString().split('T')[0];
    
    const params = new URLSearchParams({
      from: deal.from,
      to: deal.to,
      departDate: departDate,
      returnDate: '',
      travelers: '1',
      cabinClass: 'economy',
      tripType: 'oneway'
    });
    
    router.push(`/search-results?${params.toString()}`);
  };
  
  return (
    <section className="py-16 bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent">
            Most Popular International Deals
          </h2>
          <p className="text-gray-600 text-xl">Fly abroad at unbeatable prices</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {internationalDeals.map((deal, index) => (
            <Card 
              key={index} 
              className="hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-purple-300 hover:scale-105 overflow-hidden group"
              onClick={() => handleDealClick(deal)}
            >
              <div className="absolute top-0 right-0 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-bl-2xl font-bold flex items-center gap-1">
                <Globe className="w-4 h-4" />
                Save {deal.savings}
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800">{deal.fromCity}</h3>
                    <p className="text-purple-600 font-semibold text-sm">{deal.from}</p>
                  </div>
                  <div className="bg-gradient-to-r from-purple-500 to-pink-600 p-3 rounded-full">
                    <Plane className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="text-2xl font-bold text-gray-800">{deal.toCity}</h3>
                    <p className="text-pink-600 font-semibold text-sm">{deal.to}</p>
                  </div>
                </div>
                <div className="border-t-2 border-gray-100 pt-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="text-xs text-gray-500 mb-1">Airline</p>
                      <p className="text-sm font-semibold text-gray-700">{deal.airline}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 mb-1">Starting from</p>
                      <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                        ${deal.price}
                      </p>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold py-6 rounded-full shadow-lg hover:shadow-xl transition-all">
                    View Details <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}