export const airlines = [
  {
    name: 'American Airlines',
    code: 'AA',
    logo: 'https://logos-world.net/wp-content/uploads/2020/03/American-Airlines-Logo.png'
  },
  {
    name: 'Delta Airlines',
    code: 'DL',
    logo: 'https://logos-world.net/wp-content/uploads/2023/01/Delta-Air-Lines-Logo.png'
  },
  {
    name: 'United Airlines',
    code: 'UA',
    logo: 'https://logos-world.net/wp-content/uploads/2023/01/United-Airlines-Symbol.png'
  },
  {
    name: 'Emirates',
    code: 'EK',
    logo: 'https://logos-world.net/wp-content/uploads/2023/02/Emirates-Logo.png'
  },
  {
    name: 'Qatar Airways',
    code: 'QR',
    logo: 'https://logos-world.net/wp-content/uploads/2023/02/Qatar-Airways-Logo.png'
  },
  {
    name: 'British Airways',
    code: 'BA',
    logo: 'https://logos-world.net/wp-content/uploads/2023/01/British-Airways-Logo.png'
  },
  {
    name: 'Lufthansa',
    code: 'LH',
    logo: 'https://logos-world.net/wp-content/uploads/2023/02/Lufthansa-Logo.png'
  },
  {
    name: 'Air France',
    code: 'AF',
    logo: 'https://logos-world.net/wp-content/uploads/2023/01/Air-France-Logo.png'
  },
  {
    name: 'Southwest Airlines',
    code: 'WN',
    logo: 'https://logos-world.net/wp-content/uploads/2023/02/Southwest-Airlines-Logo.png'
  },
  {
    name: 'JetBlue',
    code: 'B6',
    logo: 'https://logos-world.net/wp-content/uploads/2023/02/JetBlue-Logo.png'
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
  { code: 'NRT', name: 'Tokyo (NRT)', city: 'Tokyo' }
];

export function generateFlightResults(from, to, departDate, returnDate) {
  const flights = [];
  const basePrice = 200 + Math.random() * 800;
  
  for (let i = 0; i < 12; i++) {
    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const stops = Math.floor(Math.random() * 3);
    const departHour = 6 + Math.floor(Math.random() * 16);
    const duration = 3 + Math.floor(Math.random() * 12);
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
  { from: 'SFO', to: 'NRT', fromCity: 'San Francisco', toCity: 'Tokyo', price: 549 },
  { from: 'DFW', to: 'SYD', fromCity: 'Dallas', toCity: 'Sydney', price: 799 }
];

export const domesticDeals = [
  { from: 'JFK', to: 'LAX', fromCity: 'New York', toCity: 'Los Angeles', price: 129, airline: 'American Airlines', savings: '45%' },
  { from: 'LAX', to: 'SFO', fromCity: 'Los Angeles', toCity: 'San Francisco', price: 89, airline: 'United Airlines', savings: '40%' },
  { from: 'MIA', to: 'ORD', fromCity: 'Miami', toCity: 'Chicago', price: 149, airline: 'Delta Airlines', savings: '50%' },
  { from: 'DFW', to: 'JFK', fromCity: 'Dallas', toCity: 'New York', price: 139, airline: 'American Airlines', savings: '42%' },
  { from: 'ORD', to: 'LAX', fromCity: 'Chicago', toCity: 'Los Angeles', price: 119, airline: 'Southwest Airlines', savings: '48%' },
  { from: 'SFO', to: 'MIA', fromCity: 'San Francisco', toCity: 'Miami', price: 159, airline: 'JetBlue', savings: '38%' }
];

export const internationalDeals = [
  { from: 'JFK', to: 'LHR', fromCity: 'New York', toCity: 'London', price: 399, airline: 'British Airways', savings: '55%' },
  { from: 'LAX', to: 'NRT', fromCity: 'Los Angeles', toCity: 'Tokyo', price: 549, airline: 'United Airlines', savings: '48%' },
  { from: 'MIA', to: 'CDG', fromCity: 'Miami', toCity: 'Paris', price: 449, airline: 'Air France', savings: '52%' },
  { from: 'SFO', to: 'DXB', fromCity: 'San Francisco', toCity: 'Dubai', price: 599, airline: 'Emirates', savings: '60%' },
  { from: 'ORD', to: 'FRA', fromCity: 'Chicago', toCity: 'Frankfurt', price: 479, airline: 'Lufthansa', savings: '50%' },
  { from: 'DFW', to: 'SYD', fromCity: 'Dallas', toCity: 'Sydney', price: 799, airline: 'Qantas', savings: '45%' }
];