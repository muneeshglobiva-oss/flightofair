'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Plane } from 'lucide-react';

export default function FlightCard({ flight, onBookNow }) {
  return (
    <Card className="hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-cyan-200 overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <CardContent className="p-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Airline Info */}
          <div className="flex items-center gap-4 flex-1">
            <div className="bg-gradient-to-br from-cyan-50 to-purple-50 p-3 rounded-xl">
              <img 
                src={flight.logo} 
                alt={flight.airline}
                className="w-16 h-16 rounded-lg object-cover"
              />
            </div>
            <div>
              <h3 className="font-bold text-xl text-gray-800">{flight.airline}</h3>
              <p className="text-sm text-gray-500 font-semibold">{flight.airlineCode}</p>
            </div>
          </div>
          
          {/* Flight Times */}
          <div className="flex items-center gap-8 flex-1 justify-center">
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-800">{flight.departureTime}</p>
              <p className="text-sm text-cyan-600 font-semibold mt-1">{flight.from}</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-full mb-2">
                <Plane className="w-6 h-6 text-white" />
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <p className="text-sm text-gray-600 font-semibold">{flight.duration}</p>
              </div>
              <p className="text-xs text-gray-500 mt-1 font-medium">
                {flight.stops === 0 ? 'Non-stop' : `${flight.stops} ${flight.stops === 1 ? 'stop' : 'stops'}`}
              </p>
            </div>
            
            <div className="text-center">
              <p className="text-3xl font-bold text-gray-800">{flight.arrivalTime}</p>
              <p className="text-sm text-purple-600 font-semibold mt-1">{flight.to}</p>
            </div>
          </div>
          
          {/* Price & Book Button */}
          <div className="flex flex-col items-end gap-3 flex-1">
            <div className="text-right">
              <p className="text-sm text-gray-500">Starting from</p>
              <p className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
                ${flight.price}
              </p>
              <p className="text-xs text-gray-400">per person</p>
            </div>
            <Button 
              onClick={() => onBookNow(flight)}
              className="bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold px-10 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              Book Now
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}