'use client';

import { Card, CardContent } from '@/components/ui/card';
import { DollarSign, Shield, Clock, HeadphonesIcon, TrendingDown, Award } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <DollarSign className="w-12 h-12 text-cyan-500" />,
      title: 'Best Price Guarantee',
      description: 'Compare prices from multiple airlines and find the cheapest flight tickets with our meta search engine.'
    },
    {
      icon: <TrendingDown className="w-12 h-12 text-purple-500" />,
      title: 'Exclusive Deals',
      description: 'Access unpublished fares and special discounts on group bookings and premium economy flights.'
    },
    {
      icon: <Clock className="w-12 h-12 text-blue-500" />,
      title: '24/7 Service',
      description: 'Round-the-clock customer support to assist you whenever you need help with your booking.'
    },
    {
      icon: <HeadphonesIcon className="w-12 h-12 text-orange-500" />,
      title: 'Expert Support',
      description: 'Dedicated team with wealth of knowledge to guide you to the best possible airfare deals.'
    },
    {
      icon: <Shield className="w-12 h-12 text-green-500" />,
      title: 'Secure Booking',
      description: 'Your personal information is protected with industry-leading security measures.'
    },
    {
      icon: <Award className="w-12 h-12 text-pink-500" />,
      title: 'Personalized Options',
      description: 'Customize your air travel based on individual preferences with our tailored search options.'
    }
  ];
  
  return (
    <section className="py-16 bg-gradient-to-br from-white via-cyan-50 to-purple-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Why Choose FLIGHTOFAIR
          </h2>
          <p className="text-gray-600 text-xl">Your trusted partner for budget-friendly air travel</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-cyan-200">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-br from-cyan-50 to-purple-50 p-4 rounded-2xl">
                    {feature.icon}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}