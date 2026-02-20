'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { airports } from '@/lib/flightData';
import { Plane, Calendar, Users } from 'lucide-react';
import SearchLoader from '@/components/SearchLoader';

export default function SearchWidget() {
  const router = useRouter();
  const [tripType, setTripType] = useState('roundtrip');
  const [isLoading, setIsLoading] = useState(false);
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    departDate: '',
    returnDate: '',
    travelers: '1',
    cabinClass: 'economy'
  });

  const handleSearch = (e) => {
    e.preventDefault();
    
    if (!searchData.from || !searchData.to || !searchData.departDate) {
      alert('Please fill in all required fields');
      return;
    }
    
    if (tripType === 'roundtrip' && !searchData.returnDate) {
      alert('Please select return date for round trip');
      return;
    }
    
    // Show loader
    setIsLoading(true);
    
    const params = new URLSearchParams({
      from: searchData.from,
      to: searchData.to,
      departDate: searchData.departDate,
      returnDate: searchData.returnDate || '',
      travelers: searchData.travelers,
      cabinClass: searchData.cabinClass,
      tripType: tripType
    });
    
    // Simulate loading for 2 seconds
    setTimeout(() => {
      setIsLoading(false);
      router.push(`/search-results?${params.toString()}`);
    }, 2000);
  };

  return (
    <>
      <SearchLoader isLoading={isLoading} />
      
      <Card className="p-8 bg-white/95 backdrop-blur-sm shadow-2xl rounded-2xl border-0">
        <form onSubmit={handleSearch}>
          {/* Trip Type Selector */}
          <div className="flex gap-4 mb-6">
            <button
              type="button"
              onClick={() => setTripType('roundtrip')}
              className={`px-8 py-3 rounded-full font-bold transition-all text-base ${
                tripType === 'roundtrip'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Round Trip
            </button>
            <button
              type="button"
              onClick={() => setTripType('oneway')}
              className={`px-8 py-3 rounded-full font-bold transition-all text-base ${
                tripType === 'oneway'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              One Way
            </button>
          </div>

          {/* Search Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* From */}
            <div>
              <Label htmlFor="from" className="text-sm font-semibold mb-2 block text-gray-700">
                <Plane className="inline w-4 h-4 mr-1 text-cyan-600" />
                From
              </Label>
              <Select
                value={searchData.from}
                onValueChange={(value) => setSearchData({ ...searchData, from: value })}
              >
                <SelectTrigger className="w-full h-12 border-2 border-gray-200 hover:border-cyan-400 transition-colors">
                  <SelectValue placeholder="Select airport" />
                </SelectTrigger>
                <SelectContent>
                  {airports.map((airport) => (
                    <SelectItem key={airport.code} value={airport.code}>
                      {airport.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* To */}
            <div>
              <Label htmlFor="to" className="text-sm font-semibold mb-2 block text-gray-700">
                <Plane className="inline w-4 h-4 mr-1 text-purple-600" />
                To
              </Label>
              <Select
                value={searchData.to}
                onValueChange={(value) => setSearchData({ ...searchData, to: value })}
              >
                <SelectTrigger className="w-full h-12 border-2 border-gray-200 hover:border-purple-400 transition-colors">
                  <SelectValue placeholder="Select airport" />
                </SelectTrigger>
                <SelectContent>
                  {airports.map((airport) => (
                    <SelectItem key={airport.code} value={airport.code}>
                      {airport.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Depart Date */}
            <div>
              <Label htmlFor="departDate" className="text-sm font-semibold mb-2 block text-gray-700">
                <Calendar className="inline w-4 h-4 mr-1 text-cyan-600" />
                Depart
              </Label>
              <Input
                type="date"
                id="departDate"
                value={searchData.departDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setSearchData({ ...searchData, departDate: e.target.value })}
                className="w-full h-12 border-2 border-gray-200 hover:border-cyan-400 transition-colors"
              />
            </div>

            {/* Return Date */}
            <div>
              <Label htmlFor="returnDate" className="text-sm font-semibold mb-2 block text-gray-700">
                <Calendar className="inline w-4 h-4 mr-1 text-purple-600" />
                Return
              </Label>
              <Input
                type="date"
                id="returnDate"
                value={searchData.returnDate}
                min={searchData.departDate || new Date().toISOString().split('T')[0]}
                onChange={(e) => setSearchData({ ...searchData, returnDate: e.target.value })}
                className="w-full h-12 border-2 border-gray-200 hover:border-purple-400 transition-colors"
                disabled={tripType === 'oneway'}
              />
            </div>
          </div>

          {/* Travelers & Class */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <Label htmlFor="travelers" className="text-sm font-semibold mb-2 block text-gray-700">
                <Users className="inline w-4 h-4 mr-1 text-cyan-600" />
                Travelers
              </Label>
              <Select
                value={searchData.travelers}
                onValueChange={(value) => setSearchData({ ...searchData, travelers: value })}
              >
                <SelectTrigger className="w-full h-12 border-2 border-gray-200 hover:border-cyan-400 transition-colors">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                    <SelectItem key={num} value={num.toString()}>
                      {num} {num === 1 ? 'Traveler' : 'Travelers'}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="cabinClass" className="text-sm font-semibold mb-2 block text-gray-700">
                Cabin Class
              </Label>
              <Select
                value={searchData.cabinClass}
                onValueChange={(value) => setSearchData({ ...searchData, cabinClass: value })}
              >
                <SelectTrigger className="w-full h-12 border-2 border-gray-200 hover:border-purple-400 transition-colors">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="economy">Economy</SelectItem>
                  <SelectItem value="premium">Premium Economy</SelectItem>
                  <SelectItem value="business">Business</SelectItem>
                  <SelectItem value="first">First Class</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button 
                type="submit" 
                disabled={isLoading}
                className="w-full h-12 bg-gradient-to-r from-orange-500 to-pink-600 hover:from-orange-600 hover:to-pink-700 text-white font-bold text-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-50"
              >
                {isLoading ? 'Searching...' : 'Search Flights'}
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </>
  );
}