export const airlines = [
  {
    name: 'American Airlines',
    code: 'AA',
    logo: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=100&h=100&fit=crop'
  },
  {
    name: 'Delta Airlines',
    code: 'DL',
    logo: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=100&h=100&fit=crop'
  },
  {
    name: 'United Airlines',
    code: 'UA',
    logo: 'https://images.unsplash.com/photo-1583042309875-e5e0c7e00058?w=100&h=100&fit=crop'
  },
  {
    name: 'Emirates',
    code: 'EK',
    logo: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=100&h=100&fit=crop'
  },
  {
    name: 'Qatar Airways',
    code: 'QR',
    logo: 'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=100&h=100&fit=crop'
  },
  {
    name: 'British Airways',
    code: 'BA',
    logo: 'https://images.unsplash.com/photo-1544016768-982d1554f0b9?w=100&h=100&fit=crop'
  },
  {
    name: 'Lufthansa',
    code: 'LH',
    logo: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=100&h=100&fit=crop'
  },
  {
    name: 'Air France',
    code: 'AF',
    logo: 'https://images.unsplash.com/photo-1583042309875-e5e0c7e00058?w=100&h=100&fit=crop'
  }
];

export const airports = [
  { code: 'JFK', name: 'New York (JFK)', city: 'New York' },
  { code: 'LAX', name: 'Los Angeles (LAX)', city: 'Los Angeles' },
  { code: 'ORD', name: 'Chicago (ORD)', city: 'Chicago' },
  { code: 'MIA', name: 'Miami (MIA)', city: 'Miami' },
  { code: 'DFW', name: 'Dallas (DFW)', city: 'Dallas' },
  { code: 'SFO', name: 'San Francisco (SFO)', city: 'San Francisco' },
  { code: 'LHR', name: 'London (LHR)', city: 'London' },
  { code: 'DXB', name: 'Dubai (DXB)', city: 'Dubai' },
  { code: 'CDG', name: 'Paris (CDG)', city: 'Paris' },
  { code: 'FRA', name: 'Frankfurt (FRA)', city: 'Frankfurt' },
  { code: 'AMS', name: 'Amsterdam (AMS)', city: 'Amsterdam' },
  { code: 'MAD', name: 'Madrid (MAD)', city: 'Madrid' },
  { code: 'SYD', name: 'Sydney (SYD)', city: 'Sydney' },
  { code: 'SIN', name: 'Singapore (SIN)', city: 'Singapore' },
  { code: 'HKG', name: 'Hong Kong (HKG)', city: 'Hong Kong' },
  { code: 'TOK', name: 'Tokyo (NRT)', city: 'Tokyo' }
];

export function generateFlightResults(from, to, departDate, returnDate) {
  const flights = [];
  const basePrice = 200 + Math.random() * 800;
  
  for (let i = 0; i < 12; i++) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const stops = Math.floor(Math.random() * 3); // 0, 1, or 2 stops
    const departHour = 6 + Math.floor(Math.random() * 16);
    const duration = 3 + Math.floor(Math.random() * 12); // 3-15 hours
    const arrivalHour = (departHour + duration) % 24;
    
    const price = Math.round(basePrice + (Math.random() * 400) - 200);
    
    flights.push({
      id: `FL${Date.now()}-${i}`,
      airline: airline.name,
      airlineCode: airline.code,
      logo: airline.logo,
      departureTime: `${departHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      arrivalTime: `${arrivalHour.toString().padStart(2, '0')}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
      duration: `${Math.floor(duration)}h ${Math.floor((duration % 1) * 60)}m`,
      stops: stops,
      price: price,
      from: from,
      to: to,
      departDate: departDate,
      returnDate: returnDate
    });
  }
  
  return flights.sort((a, b) => a.price - b.price);
}

export const popularRoutes = [
  { from: 'JFK', to: 'LAX', fromCity: 'New York', toCity: 'Los Angeles', price: 189 },
  { from: 'LAX', to: 'LHR', fromCity: 'Los Angeles', toCity: 'London', price: 449 },
  { from: 'MIA', to: 'CDG', fromCity: 'Miami', toCity: 'Paris', price: 399 },
  { from: 'ORD', to: 'DXB', fromCity: 'Chicago', toCity: 'Dubai', price: 599 },
  { from: 'SFO', to: 'TOK', fromCity: 'San Francisco', toCity: 'Tokyo', price: 549 },
  { from: 'DFW', to: 'SYD', fromCity: 'Dallas', toCity: 'Sydney', price: 799 }
];