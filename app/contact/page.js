'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const metadata = {
  title: 'Contact Us - FLIGHTOFAIR Customer Support',
  description: 'Get in touch with FLIGHTOFAIR customer support. Call +1-866-754-6094 for 24/7 assistance with flight bookings and travel inquiries.',
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <section className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            We're here to help you 24/7 with all your travel needs
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="bg-gradient-to-br from-cyan-500 to-blue-600 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Call Us</h3>
                  <p className="text-gray-600 mb-4">Speak with our travel experts</p>
                  <a href="tel:+18667546094" className="text-3xl font-bold text-cyan-600 hover:text-cyan-700">
                    +1-866-754-6094
                  </a>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-shadow">
                <CardContent className="p-8">
                  <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-800">Email Us</h3>
                  <p className="text-gray-600 mb-4">Send us your inquiries</p>
                  <a href="mailto:support@flightofair.com" className="text-xl font-bold text-purple-600 hover:text-purple-700">
                    support@flightofair.com
                  </a>
                </CardContent>
              </Card>
            </div>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-6">
                  <div className="bg-gradient-to-br from-orange-500 to-red-600 p-3 rounded-full">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-2 text-gray-800">Business Hours</h3>
                    <p className="text-lg text-gray-700 font-semibold">24/7 Customer Support</p>
                    <p className="text-gray-600">We're available around the clock to assist you</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white shadow-2xl">
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold mb-4 text-center">How Can We Help You?</h3>
                <p className="text-xl mb-6 text-center">Our dedicated team of customer service representatives with a wealth of knowledge and experience related to air travel is ready to assist you.</p>
                <div className="grid md:grid-cols-2 gap-4 text-center">
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                    <h4 className="font-bold text-lg mb-2">Flight Bookings</h4>
                    <p className="text-sm">New reservations & modifications</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                    <h4 className="font-bold text-lg mb-2">Special Requests</h4>
                    <p className="text-sm">Group bookings & custom itineraries</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                    <h4 className="font-bold text-lg mb-2">Price Inquiries</h4>
                    <p className="text-sm">Best deals & price matching</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg">
                    <h4 className="font-bold text-lg mb-2">Technical Support</h4>
                    <p className="text-sm">Website & booking assistance</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}