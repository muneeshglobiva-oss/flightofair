'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { popularRoutes } from '@/lib/flightData';
import { Plane, ArrowRight } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function PopularRoutes() {
  const router = useRouter();
  
  const handleRouteClick = (route) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const departDate = tomorrow.toISOString().split('T')[0];
    
    const params = new URLSearchParams({
      from: route.from,
      to: route.to,
      departDate: departDate,
      returnDate: '',
      travelers: '1',
      cabinClass: 'economy',
      tripType: 'oneway'
    });
    
    router.push(`/search-results?${params.toString()}`);
  };
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Popular Routes
          </h2>
          <p className="text-gray-600 text-xl">Discover our best deals on trending destinations</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularRoutes.map((route, index) => (
            <Card 
              key={index} 
              className="hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-cyan-300 hover:scale-105 overflow-hidden group"
              onClick={() => handleRouteClick(route)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800">{route.fromCity}</h3>
                    <p className="text-cyan-600 font-semibold">{route.from}</p>
                  </div>
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-full">
                    <Plane className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 text-right">
                    <h3 className="text-2xl font-bold text-gray-800">{route.toCity}</h3>
                    <p className="text-purple-600 font-semibold">{route.to}</p>
                  </div>
                </div>
                <div className="border-t-2 border-gray-100 pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Starting from</p>
                    <p className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                      ${route.price}
                    </p>
                  </div>
                  <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold px-6 py-6 rounded-full shadow-lg hover:shadow-xl transition-all">
                    View Deals <ArrowRight className="ml-2 w-5 h-5" />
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