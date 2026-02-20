'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import FlightCard from '@/components/FlightCard';
import CTAModal from '@/components/CTAModal';
import Footer from '@/components/Footer';
import { generateFlightResults, airports } from '@/lib/flightData';
import { ArrowLeft, Plane } from 'lucide-react';

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [flights, setFlights] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchInfo, setSearchInfo] = useState({
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    travelers: '',
    cabinClass: '',
    tripType: ''
  });

  useEffect(() => {
    // Get search parameters
    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const departDate = searchParams.get('departDate');
    const returnDate = searchParams.get('returnDate');
    const travelers = searchParams.get('travelers');
    const cabinClass = searchParams.get('cabinClass');
    const tripType = searchParams.get('tripType');
    
    setSearchInfo({ from, to, departDate, returnDate, travelers, cabinClass, tripType });
    
    // Generate flight results
    if (from && to && departDate) {
      const results = generateFlightResults(from, to, departDate, returnDate);
      setFlights(results);
    }
  }, [searchParams]);

  const handleBookNow = (flight) => {
    setSelectedFlight(flight);
    setIsModalOpen(true);
  };

  const getAirportName = (code) => {
    const airport = airports.find(a => a.code === code);
    return airport ? airport.name : code;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <Button 
            variant="ghost" 
            className="text-white hover:bg-blue-700 mb-4"
            onClick={() => router.push('/')}
          >
            <ArrowLeft className="mr-2" /> Back to Home
          </Button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Available Flights</h1>
              <div className="flex items-center gap-4 text-lg">
                <span>{getAirportName(searchInfo.from)}</span>
                <Plane className="w-5 h-5" />
                <span>{getAirportName(searchInfo.to)}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90">Departure: {searchInfo.departDate}</p>
              {searchInfo.returnDate && (
                <p className="text-sm opacity-90">Return: {searchInfo.returnDate}</p>
              )}
              <p className="text-sm opacity-90">
                {searchInfo.travelers} {parseInt(searchInfo.travelers) === 1 ? 'Traveler' : 'Travelers'} • {searchInfo.cabinClass}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-8">
        <Card className="p-6 mb-6 bg-white">
          <p className="text-lg">
            <span className="font-bold">{flights.length} flights found</span> for your search
          </p>
        </Card>

        <div className="space-y-4">
          {flights.map((flight) => (
            <FlightCard 
              key={flight.id} 
              flight={flight} 
              onBookNow={handleBookNow}
            />
          ))}
        </div>

        {flights.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-xl text-gray-500">No flights found for your search criteria.</p>
            <Button 
              className="mt-4 bg-blue-600 hover:bg-blue-700"
              onClick={() => router.push('/')}
            >
              Try a New Search
            </Button>
          </Card>
        )}
      </div>

      {/* CTA Modal */}
      {selectedFlight && (
        <CTAModal 
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          flight={selectedFlight}
        />
      )}

      <Footer />
    </div>
  );
}

export default function SearchResults() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Loading flights...</p>
        </div>
      </div>
    }>
      <SearchResultsContent />
    </Suspense>
  );
}