'use client';

import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Phone, X, Calendar, Edit, XCircle, Headphones } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function CallModal({ isOpen, onClose, flight }) {
  const callReasons = [
    {
      icon: <Phone className="w-8 h-8" />,
      title: 'New Booking',
      description: 'Get the best fares and exclusive deals',
      gradient: 'from-blue-500 to-cyan-600',
      bgGradient: 'from-blue-50 to-cyan-50'
    },
    {
      icon: <Edit className="w-8 h-8" />,
      title: 'Changes',
      description: 'Modify your existing reservation',
      gradient: 'from-purple-500 to-pink-600',
      bgGradient: 'from-purple-50 to-pink-50'
    },
    {
      icon: <XCircle className="w-8 h-8" />,
      title: 'Cancellations',
      description: 'Cancel or request refund',
      gradient: 'from-orange-500 to-red-600',
      bgGradient: 'from-orange-50 to-red-50'
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: '24/7 Assistance',
      description: 'Get help anytime, anywhere',
      gradient: 'from-green-500 to-teal-600',
      bgGradient: 'from-green-50 to-teal-50'
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl p-0 overflow-hidden border-2 border-cyan-300">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-50 rounded-full bg-white/90 p-2 hover:bg-white transition-colors shadow-lg"
        >
          <X className="h-4 w-4 text-gray-600" />
        </button>

        {/* Header with professional image */}
        <div className="relative h-32 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1200&h=400&fit=crop)'
            }}
          ></div>
          <div className="relative z-10 h-full flex items-center justify-center text-white">
            <div className="text-center">
              <Phone className="w-12 h-12 mx-auto mb-2" />
              <h2 className="text-2xl font-bold mb-1">Call Our Travel Experts</h2>
              <p className="text-sm">Available 24/7 for Your Convenience</p>
            </div>
          </div>
        </div>

        {/* Flight Details (if provided) */}
        {flight && (
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-3 border-b border-cyan-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600">Selected Flight</p>
                <p className="text-base font-bold text-gray-800">
                  {flight.from} → {flight.to}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-600">Starting from</p>
                <p className="text-xl font-bold text-orange-600">${flight.price}</p>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="p-5 bg-white">
          <div className="text-center mb-4">
            <h3 className="text-xl font-bold text-gray-800 mb-1">
              How Can We Help You Today?
            </h3>
            <p className="text-sm text-gray-600">
              Select the service you need and speak with our experts
            </p>
          </div>

          {/* Service Options Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            {callReasons.map((reason, index) => (
              <Card 
                key={index} 
                className="hover:shadow-lg transition-shadow duration-300 border border-gray-200"
              >
                <CardContent className="p-4">
                  <div className="flex flex-col items-center text-center gap-2">
                    <div className={`bg-gradient-to-br ${reason.gradient} p-2.5 rounded-lg text-white`}>
                      {reason.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-800 mb-1">
                        {reason.title}
                      </h4>
                      <p className="text-xs text-gray-600">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main CTA */}
          <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 rounded-xl p-4 text-white text-center mb-3">
            <p className="text-base font-semibold mb-3">Ready to Book or Need Assistance?</p>
            <a href="tel:+18667546094" className="block">
              <button className="w-full bg-white text-orange-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-full text-xl transition-colors shadow-lg flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" />
                +1-866-754-6094
              </button>
            </a>
            <p className="text-xs mt-2 opacity-90">Tap to call now • Available 24/7</p>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="bg-gray-50 rounded-lg py-2">
              <p className="text-xl font-bold text-cyan-600">24/7</p>
              <p className="text-xs text-gray-600">Support</p>
            </div>
            <div className="bg-gray-50 rounded-lg py-2">
              <p className="text-xl font-bold text-purple-600">60%</p>
              <p className="text-xs text-gray-600">Max Savings</p>
            </div>
            <div className="bg-gray-50 rounded-lg py-2">
              <p className="text-xl font-bold text-orange-600">10K+</p>
              <p className="text-xs text-gray-600">Happy Customers</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}