'use client';

import { Card, CardContent } from '@/components/ui/card';
import { DollarSign, Shield, Clock, HeadphonesIcon } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: <DollarSign className="w-12 h-12 text-blue-600" />,
      title: 'Best Price Guarantee',
      description: 'We offer the most competitive prices on flights. Find a better deal? We\'ll match it!'
    },
    {
      icon: <Shield className="w-12 h-12 text-blue-600" />,
      title: 'Secure Booking',
      description: 'Your personal information is protected with industry-leading security measures.'
    },
    {
      icon: <Clock className="w-12 h-12 text-blue-600" />,
      title: '24/7 Service',
      description: 'Round-the-clock customer support to assist you whenever you need help.'
    },
    {
      icon: <HeadphonesIcon className="w-12 h-12 text-blue-600" />,
      title: 'Expert Support',
      description: 'Our travel experts are ready to help you find the perfect flight for your journey.'
    }
  ];
  
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-gray-600 text-lg">Your trusted partner for hassle-free travel booking</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}