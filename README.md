# Flight Deals - Travel Campaign Website

A production-ready travel campaign website for lead generation and flight deal marketing.

## 🌟 Features

- **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS and shadcn/ui components
- **Flight Search**: Comprehensive search widget with one-way and round-trip options
- **Search Results**: Display of flight options with detailed information
- **Lead Capture**: CTA modal for collecting customer information
- **Popular Routes**: Featured destination routes with pricing
- **Social Proof**: Testimonials and trust indicators
- **Mobile Responsive**: Optimized for all device sizes

## 🏗️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: MongoDB
- **UI Components**: shadcn/ui, Radix UI
- **Icons**: Lucide React
- **Form Handling**: React Hook Form with Zod validation

## 📁 Project Structure

```
/app
├── app/
│   ├── page.js                    # Home page
│   ├── search-results/page.js     # Flight search results
│   ├── layout.js                  # Root layout
│   ├── globals.css                # Global styles
│   └── api/
│       └── [[...path]]/route.js   # API routes (leads management)
├── components/
│   ├── Hero.js                    # Hero section with search widget
│   ├── SearchWidget.js            # Flight search form
│   ├── FlightCard.js              # Individual flight result card
│   ├── CTAModal.js                # Lead capture modal
│   ├── PopularRoutes.js           # Popular destinations section
│   ├── WhyChooseUs.js             # Features section
│   ├── Testimonials.js            # Customer testimonials
│   └── Footer.js                  # Site footer
└── lib/
    ├── mongodb.js                 # MongoDB connection utility
    └── flightData.js              # Flight data generation & mock data

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB running on localhost:27017
- Yarn package manager

### Installation

1. Clone the repository:
```bash
cd /app
```

2. Install dependencies:
```bash
yarn install
```

3. Configure environment variables:
```bash
# .env file should contain:
MONGO_URL=mongodb://localhost:27017
DB_NAME=travel_campaign
NEXT_PUBLIC_BASE_URL=https://your-domain.com
CORS_ORIGINS=*
```

4. Start the development server:
```bash
yarn dev
```

5. Open http://localhost:3000 in your browser

## 📡 API Endpoints

### GET /api
Health check endpoint
```bash
curl http://localhost:3000/api
```
Response: `{ "message": "Travel Campaign API is running", "version": "1.0.0" }`

### POST /api/leads
Submit a new flight booking lead

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "fromAirport": "JFK",
  "toAirport": "LAX",
  "departureDate": "2025-07-15",
  "returnDate": "2025-07-22",
  "airline": "American Airlines",
  "price": 299
}
```

**Required Fields:**
- fullName
- email (validated format)
- phone (10-15 digits)
- fromAirport
- toAirport
- departureDate
- airline
- price

**Optional Fields:**
- returnDate (for round-trip flights)

**Response:**
```json
{
  "success": true,
  "message": "Lead submitted successfully",
  "leadId": "uuid-here"
}
```

### GET /api/leads
Retrieve all leads (Admin endpoint)

```bash
curl http://localhost:3000/api/leads
```

**Response:**
```json
{
  "success": true,
  "count": 10,
  "leads": [...]
}
```

## 💾 Database Schema

### Leads Collection

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | UUID | Yes | Unique identifier |
| fullName | String | Yes | Customer full name |
| email | String | Yes | Email address (validated) |
| phone | String | Yes | Phone number (10-15 digits) |
| fromAirport | String | Yes | Departure airport code |
| toAirport | String | Yes | Arrival airport code |
| departureDate | String | Yes | Departure date (YYYY-MM-DD) |
| returnDate | String | No | Return date (YYYY-MM-DD) |
| airline | String | Yes | Airline name |
| price | Number | Yes | Flight price |
| createdAt | Date | Yes | Timestamp of lead creation |
| status | String | Yes | Lead status (default: 'new') |

## 🎨 UI Components

### Available shadcn/ui Components
- Button
- Card
- Dialog (Modal)
- Input
- Label
- Select
- And more from Radix UI library

### Custom Components
- **Hero**: Full-width hero section with background image
- **SearchWidget**: Multi-field flight search form
- **FlightCard**: Displays flight details with booking CTA
- **CTAModal**: Lead capture form with validation
- **PopularRoutes**: Grid of featured destinations
- **WhyChooseUs**: Feature highlights
- **Testimonials**: Customer reviews
- **Footer**: Site footer with links

## 🔄 User Flow

1. **Homepage**: User lands on homepage, sees hero with search widget
2. **Search**: User fills in flight search criteria and clicks "Search Flights"
3. **Results**: User sees list of available flights sorted by price
4. **Book Now**: User clicks "Book Now" on desired flight
5. **CTA Modal**: Modal opens with flight details and lead capture form
6. **Submit**: User fills form and submits
7. **Confirmation**: Success message displayed, lead saved to database
8. **Follow-up**: Sales team contacts customer using captured details

## 🧪 Testing

### Backend API Testing
All backend endpoints have been tested and verified:
- ✅ Health check endpoint
- ✅ Lead submission with validation
- ✅ Email format validation
- ✅ Phone number validation
- ✅ Required fields validation
- ✅ MongoDB data persistence
- ✅ Lead retrieval endpoint
- ✅ CORS configuration

### Test Commands

```bash
# Test API health
curl http://localhost:3000/api

# Test lead submission
curl -X POST http://localhost:3000/api/leads \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User",
    "email": "test@example.com",
    "phone": "1234567890",
    "fromAirport": "JFK",
    "toAirport": "LAX",
    "departureDate": "2025-07-15",
    "airline": "Delta",
    "price": 350
  }'

# Get all leads
curl http://localhost:3000/api/leads
```

## 🔐 Security Features

- Email format validation
- Phone number validation (10-15 digits)
- Required field validation
- Parameterized MongoDB queries (no SQL injection)
- CORS headers configured
- Input sanitization

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🎯 Lead Generation Strategy

This is a **campaign website**, not a real-time booking engine:
- Displays attractive flight deals
- Captures user interest through search functionality
- Shows competitive pricing to drive conversions
- CTA modal captures leads at peak interest moment
- Sales team follows up to complete bookings

## 🚀 Deployment

### Production Checklist
- [ ] Set production MONGO_URL
- [ ] Update NEXT_PUBLIC_BASE_URL
- [ ] Configure CORS_ORIGINS for your domains
- [ ] Set up MongoDB indexes for performance
- [ ] Enable MongoDB authentication
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy for leads database

### Build for Production
```bash
yarn build
yarn start
```

## 📊 Admin Features

Access all captured leads:
```
GET /api/leads
```

This endpoint can be secured with authentication middleware in production.

## 🤝 Support

For questions or issues:
- Check the API documentation above
- Review component code in /components
- Test API endpoints using curl commands provided

## 📄 License

Proprietary - All rights reserved

---

**Built with ❤️ using Next.js, React, and MongoDB**
