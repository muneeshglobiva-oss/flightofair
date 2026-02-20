import './globals.css'

export const metadata = {
  title: 'FLIGHTOFAIR - Cheap Flight Tickets & Best Airfare Deals | Book Flights Online',
  description: 'Find cheap flight tickets and compare prices from multiple airlines. FLIGHTOFAIR.com offers budget-friendly airfare, last-minute deals, and personalized travel options. Book now and save!',
  keywords: 'cheap flights, flight tickets, airfare deals, book flights, budget flights, last minute flights, flight search, airline tickets, flight booking',
  openGraph: {
    title: 'FLIGHTOFAIR - Find Cheap Flight Tickets & Best Deals',
    description: 'Compare flight prices and book cheap tickets. Your one-stop destination for budget-friendly air travel.',
    url: 'https://www.flightofair.com',
    siteName: 'FLIGHTOFAIR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FLIGHTOFAIR - Cheap Flight Tickets',
    description: 'Find and book cheap flights with ease',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script dangerouslySetInnerHTML={{__html:'window.addEventListener("error",function(e){if(e.error instanceof DOMException&&e.error.name==="DataCloneError"&&e.message&&e.message.includes("PerformanceServerTiming")){e.stopImmediatePropagation();e.preventDefault()}},true);'}} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://www.flightofair.com" />
      </head>
      <body className="bg-white">
        {children}
      </body>
    </html>
  )
}