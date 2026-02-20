'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { popularRoutes } from '@/lib/flightData';
import { Plane } from 'lucide-react';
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
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Popular Routes</h2>
          <p className="text-gray-600 text-lg">Discover our best deals on trending destinations</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularRoutes.map((route, index) => (
            <Card key={index} className="hover:shadow-xl transition-shadow cursor-pointer" onClick={() => handleRouteClick(route)}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold">{route.fromCity}</h3>
                    <p className="text-gray-500">{route.from}</p>
                  </div>
                  <Plane className="w-8 h-8 text-blue-600 mx-4" />
                  <div className="flex-1 text-right">
                    <h3 className="text-2xl font-bold">{route.toCity}</h3>
                    <p className="text-gray-500">{route.to}</p>
                  </div>
                </div>
                <div className="border-t pt-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500">Starting from</p>
                    <p className="text-3xl font-bold text-orange-600">${route.price}</p>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700">View Deals</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}