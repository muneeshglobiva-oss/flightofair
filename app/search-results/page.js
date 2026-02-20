'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import FlightCard from '@/components/FlightCard';
import CallModal from '@/components/CallModal';
import Footer from '@/components/Footer';
import { generateFlightResults, airports } from '@/lib/flightData';
import { ArrowLeft, Plane, Filter } from 'lucide-react';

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
    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const departDate = searchParams.get('departDate');
    const returnDate = searchParams.get('returnDate');
    const travelers = searchParams.get('travelers');
    const cabinClass = searchParams.get('cabinClass');
    const tripType = searchParams.get('tripType');
    
    setSearchInfo({ from, to, departDate, returnDate, travelers, cabinClass, tripType });
    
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
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-8 shadow-xl">
        <div className="container mx-auto px-4">
          <Button 
            variant="ghost" 
            className="text-white hover:bg-white/20 mb-4 backdrop-blur-sm"
            onClick={() => router.push('/')}
          >
            <ArrowLeft className="mr-2" /> Back to Home
          </Button>
          
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-3">Available Flights</h1>
              <div className="flex items-center gap-4 text-lg flex-wrap">
                <span className="font-semibold">{getAirportName(searchInfo.from)}</span>
                <Plane className="w-6 h-6" />
                <span className="font-semibold">{getAirportName(searchInfo.to)}</span>
              </div>
            </div>
            <div className="text-right bg-white/10 backdrop-blur-sm p-4 rounded-lg">
              <p className="text-sm opacity-90">Departure: <span className="font-bold">{searchInfo.departDate}</span></p>
              {searchInfo.returnDate && (
                <p className="text-sm opacity-90">Return: <span className="font-bold">{searchInfo.returnDate}</span></p>
              )}
              <p className="text-sm opacity-90">
                <span className="font-bold">{searchInfo.travelers}</span> {parseInt(searchInfo.travelers) === 1 ? 'Traveler' : 'Travelers'} • {searchInfo.cabinClass}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-8">
        <Card className="p-6 mb-6 bg-white shadow-lg border-2 border-cyan-100">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-lg">
                <span className="font-bold text-2xl text-cyan-600">{flights.length} flights found</span>
                <span className="text-gray-600 ml-2">for your search</span>
              </p>
              <p className="text-sm text-gray-500 mt-1">Sorted by: Best Price</p>
            </div>
            <Button variant="outline" className="border-2 border-cyan-500 text-cyan-700 hover:bg-cyan-50">
              <Filter className="w-4 h-4 mr-2" />
              Filter Results
            </Button>
          </div>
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
          <Card className="p-12 text-center bg-white shadow-xl">
            <p className="text-xl text-gray-500 mb-4">No flights found for your search criteria.</p>
            <Button 
              className="mt-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-bold px-8 py-6 rounded-full"
              onClick={() => router.push('/')}
            >
              Try a New Search
            </Button>
          </Card>
        )}
      </div>

      {selectedFlight && (
        <CallModal 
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
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-500 to-purple-600">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-white mx-auto mb-4"></div>
          <p className="text-2xl font-bold">Searching for best flight deals...</p>
        </div>
      </div>
    }>
      <SearchResultsContent />
    </Suspense>
  );
}