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

export default function SearchWidget() {
  const router = useRouter();
  const [tripType, setTripType] = useState('roundtrip');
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
    
    const params = new URLSearchParams({
      from: searchData.from,
      to: searchData.to,
      departDate: searchData.departDate,
      returnDate: searchData.returnDate || '',
      travelers: searchData.travelers,
      cabinClass: searchData.cabinClass,
      tripType: tripType
    });
    
    router.push(`/search-results?${params.toString()}`);
  };

  return (
    <Card className="p-6 bg-white shadow-2xl">
      <form onSubmit={handleSearch}>
        {/* Trip Type Selector */}
        <div className="flex gap-4 mb-6">
          <button
            type="button"
            onClick={() => setTripType('roundtrip')}
            className={`px-6 py-2 rounded-full font-semibold transition-colors ${
              tripType === 'roundtrip'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Round Trip
          </button>
          <button
            type="button"
            onClick={() => setTripType('oneway')}
            className={`px-6 py-2 rounded-full font-semibold transition-colors ${
              tripType === 'oneway'
                ? 'bg-blue-600 text-white'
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
            <Label htmlFor="from" className="text-sm font-semibold mb-2 block">
              <Plane className="inline w-4 h-4 mr-1" />
              From
            </Label>
            <Select
              value={searchData.from}
              onValueChange={(value) => setSearchData({ ...searchData, from: value })}
            >
              <SelectTrigger className="w-full">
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
            <Label htmlFor="to" className="text-sm font-semibold mb-2 block">
              <Plane className="inline w-4 h-4 mr-1" />
              To
            </Label>
            <Select
              value={searchData.to}
              onValueChange={(value) => setSearchData({ ...searchData, to: value })}
            >
              <SelectTrigger className="w-full">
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
            <Label htmlFor="departDate" className="text-sm font-semibold mb-2 block">
              <Calendar className="inline w-4 h-4 mr-1" />
              Depart
            </Label>
            <Input
              type="date"
              id="departDate"
              value={searchData.departDate}
              min={new Date().toISOString().split('T')[0]}
              onChange={(e) => setSearchData({ ...searchData, departDate: e.target.value })}
              className="w-full"
            />
          </div>

          {/* Return Date */}
          <div>
            <Label htmlFor="returnDate" className="text-sm font-semibold mb-2 block">
              <Calendar className="inline w-4 h-4 mr-1" />
              Return
            </Label>
            <Input
              type="date"
              id="returnDate"
              value={searchData.returnDate}
              min={searchData.departDate || new Date().toISOString().split('T')[0]}
              onChange={(e) => setSearchData({ ...searchData, returnDate: e.target.value })}
              className="w-full"
              disabled={tripType === 'oneway'}
            />
          </div>
        </div>

        {/* Travelers & Class */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <Label htmlFor="travelers" className="text-sm font-semibold mb-2 block">
              <Users className="inline w-4 h-4 mr-1" />
              Travelers
            </Label>
            <Select
              value={searchData.travelers}
              onValueChange={(value) => setSearchData({ ...searchData, travelers: value })}
            >
              <SelectTrigger className="w-full">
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
            <Label htmlFor="cabinClass" className="text-sm font-semibold mb-2 block">
              Cabin Class
            </Label>
            <Select
              value={searchData.cabinClass}
              onValueChange={(value) => setSearchData({ ...searchData, cabinClass: value })}
            >
              <SelectTrigger className="w-full">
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
            <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-6">
              Search Flights
            </Button>
          </div>
        </div>
      </form>
    </Card>
  );
}