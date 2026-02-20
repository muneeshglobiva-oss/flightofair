'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Mitchell',
      location: 'New York, NY',
      rating: 5,
      text: 'Found an incredible deal through FLIGHTOFAIR! Saved over $400 on my family trip to Europe. The comparison feature made it so easy to find the best price.'
    },
    {
      name: 'Michael Chen',
      location: 'San Francisco, CA',
      rating: 5,
      text: 'Best flight search engine I\'ve used! The customer service team helped me find last-minute tickets at an unbeatable price. Will definitely use again!'
    },
    {
      name: 'Emily Rodriguez',
      location: 'Miami, FL',
      rating: 5,
      text: 'Love the price alerts feature! Got notified about a flash sale and booked my dream vacation for half the price. FLIGHTOFAIR is now my go-to for all flight bookings.'
    }
  ];
  
  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold mb-4">What Our Customers Say</h2>
          <p className="text-cyan-100 text-xl">Join thousands of happy travelers who saved on flights</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <CardContent className="p-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-white mb-4 italic text-lg leading-relaxed">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-white/20 pt-4">
                  <p className="font-bold text-white">{testimonial.name}</p>
                  <p className="text-sm text-cyan-200">{testimonial.location}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}