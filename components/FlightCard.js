'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Plane } from 'lucide-react';

export default function FlightCard({ flight, onBookNow }) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Airline Info */}
          <div className="flex items-center gap-4 flex-1">
            <img 
              src={flight.logo} 
              alt={flight.airline}
              className="w-16 h-16 rounded-lg object-cover"
            />
            <div>
              <h3 className="font-bold text-lg">{flight.airline}</h3>
              <p className="text-sm text-gray-500">{flight.airlineCode}</p>
            </div>
          </div>
          
          {/* Flight Times */}
          <div className="flex items-center gap-6 flex-1 justify-center">
            <div className="text-center">
              <p className="text-2xl font-bold">{flight.departureTime}</p>
              <p className="text-sm text-gray-500">{flight.from}</p>
            </div>
            
            <div className="flex flex-col items-center">
              <Plane className="w-6 h-6 text-blue-600 mb-1" />
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <p className="text-sm text-gray-600">{flight.duration}</p>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                {flight.stops === 0 ? 'Non-stop' : `${flight.stops} ${flight.stops === 1 ? 'stop' : 'stops'}`}
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-2xl font-bold">{flight.arrivalTime}</p>
              <p className="text-sm text-gray-500">{flight.to}</p>
            </div>
          </div>
          
          {/* Price & Book Button */}
          <div className="flex flex-col items-end gap-2 flex-1">
            <div className="text-right">
              <p className="text-sm text-gray-500">Starting from</p>
              <p className="text-3xl font-bold text-orange-600">${flight.price}</p>
              <p className="text-xs text-gray-400">per person</p>
            </div>
            <Button 
              onClick={() => onBookNow(flight)}
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-8 py-6"
            >
              Book Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}