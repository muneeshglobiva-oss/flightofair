'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Plane, Users, TrendingUp, DollarSign, Calendar, Shield } from 'lucide-react';

export const metadata = {
  title: 'About Us - FLIGHTOFAIR | Budget-Friendly Airfare Meta Search Engine',
  description: 'Learn about FLIGHTOFAIR.com - your trusted meta search engine for finding cheap flight tickets, comparing multiple airlines, and booking budget-friendly airfare.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">About FLIGHTOFAIR</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Your Trusted Meta Search Engine for Budget-Friendly Air Travel
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Looking for Budget-Friendly Airfare?</h2>
                <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                  <p>
                    Then you have found an ideal spot for it. With us, <span className="font-bold text-cyan-600">FLIGHTOFAIR.com</span>, all the travel-related essentials can be covered with ease. We offer a significant and efficacious feature tailoring to your preferences and requirements.
                  </p>
                  <p>
                    <span className="font-bold text-cyan-600">FLIGHTOFAIR.com</span> is a meta search engine where we present multiple alternatives for the exact same requirement, and you can fly at the fullest.
                  </p>
                  <p>
                    Whether you're looking for economy or high-end options! At <span className="font-bold text-purple-600">FLIGHTOFAIR.COM</span>, we have got you covered. With our array of services and features, you can manage the trip more aligned with the essentials. Also, we have a connection throughout the regions with selections of options.
                  </p>
                  <p className="font-semibold text-xl text-blue-700">
                    It is our view to create a search engine, which is one step euphoria for everything.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Key Air Travel Trends */}
            <h2 className="text-4xl font-bold mb-8 text-center text-gray-800">Key Air Travel Trends</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-3 rounded-lg">
                      <TrendingUp className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3 text-gray-800">Surge for Premium Economy</h3>
                      <p className="text-gray-600">
                        Nowadays, travelers usually book for the added comforts without going through the high cost of a business class. At FLIGHTOFAIR, we can offer it on distinct routes throughout the region.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-lg">
                      <Users className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3 text-gray-800">Bundle Airfares</h3>
                      <p className="text-gray-600">
                        Travelers choose the group fare to fly together for the leisure and the business events. We can also offer group airfare with the unpublished fare deals.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-lg">
                      <Plane className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3 text-gray-800">Personalized Experience</h3>
                      <p className="text-gray-600">
                        A passenger looks to customize their air travel based on their individual preferences, and we are the best-suited for this endeavor.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-gradient-to-br from-green-500 to-teal-600 p-3 rounded-lg">
                      <Calendar className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-3 text-gray-800">Hidden Season Travel</h3>
                      <p className="text-gray-600">
                        In order to avoid rush and high prices, travelers prefer shoulder seasons for travel. A wayfarer having similar concerns can opt for us and locate the optimal choices.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* How to Get Cheap Flight Tickets */}
            <Card className="mb-8 bg-gradient-to-br from-cyan-50 to-blue-50 border-2 border-cyan-200 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-4xl font-bold mb-6 text-center text-gray-800">How to Get Cheap Flight Tickets</h2>
                
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-2xl font-bold mb-3 text-cyan-700">1. Utilize the FLIGHTOFAIR Search Engine</h3>
                    <p className="text-gray-700">
                      Our search engine offers a comprehensive list of options for one's preferences. To access it, you get to visit our website (<strong>FLIGHTOFAIR.COM</strong>) and enter your required details. With that, we will showcase all the best deals tailored to it. We will also guarantee.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-2xl font-bold mb-3 text-purple-700">2. Sign in for the Price Alert</h3>
                    <p className="text-gray-700">
                      To be updated on the flight tickets, you can subscribe to our price alert tool. There, we share deals, discounts and coupons for distinct airlines and routes. Also, we guarantee that you get more for your money.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-2xl font-bold mb-3 text-blue-700">3. Be Flexible with the Travel Date</h3>
                    <p className="text-gray-700">
                      By being flexible with the travel dates, it is highly possible to secure a discounted airfare. An airline's flight changes on each day based on the demand, and without committing to one date, we will ensure that you can have deals for ticketing.
                    </p>
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow-md">
                    <h3 className="text-2xl font-bold mb-3 text-orange-700">4. Get a Ticket in Advance</h3>
                    <p className="text-gray-700">
                      A ticket booked much earlier than the date of departure maximizes the chance of snatching deals. At <strong>FLIGHTOFAIR.COM</strong>, we have a dedicated team of customer service representatives with a wealth of knowledge and experience related to air travel, who can guide you to the best possible ways to grab the deals and more.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white shadow-2xl">
              <CardContent className="p-8 text-center">
                <h3 className="text-3xl font-bold mb-4">Ready to Find Your Perfect Flight?</h3>
                <p className="text-xl mb-6">Call our expert team now for personalized assistance</p>
                <a 
                  href="tel:+18667546094"
                  className="inline-block bg-white text-blue-700 font-bold px-8 py-4 rounded-full text-xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
                >
                  📞 +1-866-754-6094
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}