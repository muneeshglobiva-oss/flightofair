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
      <DialogContent className="sm:max-w-3xl p-0 overflow-hidden border-4 border-cyan-400">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-50 rounded-full bg-white/90 p-2 hover:bg-white transition-all shadow-lg"
        >
          <X className="h-5 w-5 text-gray-600" />
        </button>

        {/* Header with professional image */}
        <div className="relative h-48 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1556388158-158ea5ccacbd?w=1200&h=400&fit=crop)'
            }}
          ></div>
          <div className="relative z-10 h-full flex items-center justify-center text-white">
            <div className="text-center">
              <Phone className="w-16 h-16 mx-auto mb-4 animate-bounce" />
              <h2 className="text-4xl font-bold mb-2">Call Our Travel Experts</h2>
              <p className="text-xl">Available 24/7 for Your Convenience</p>
            </div>
          </div>
        </div>

        {/* Flight Details (if provided) */}
        {flight && (
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-4 border-b-2 border-cyan-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Selected Flight</p>
                <p className="text-lg font-bold text-gray-800">
                  {flight.from} → {flight.to}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Starting from</p>
                <p className="text-2xl font-bold text-orange-600">${flight.price}</p>
              </div>
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="p-6 bg-white">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-gray-800 mb-2">
              How Can We Help You Today?
            </h3>
            <p className="text-gray-600">
              Select the service you need and speak with our experts
            </p>
          </div>

          {/* Service Options Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {callReasons.map((reason, index) => (
              <Card 
                key={index} 
                className={`hover:shadow-xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-cyan-300 overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${reason.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                <CardContent className="p-6 relative z-10">
                  <div className="flex items-start gap-4">
                    <div className={`bg-gradient-to-br ${reason.gradient} p-3 rounded-xl text-white`}>
                      {reason.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-gray-800 mb-1">
                        {reason.title}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Main CTA */}
          <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-red-500 rounded-2xl p-6 text-white text-center mb-4">
            <p className="text-lg font-semibold mb-4">Ready to Book or Need Assistance?</p>
            <a href="tel:+18667546094" className="block">
              <button className="w-full bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-2xl transition-all shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center gap-3">
                <Phone className="w-7 h-7" />
                +1-866-754-6094
              </button>
            </a>
            <p className="text-sm mt-3 opacity-90">Tap to call now • Available 24/7</p>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-cyan-600">24/7</p>
              <p className="text-xs text-gray-600">Support</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-purple-600">60%</p>
              <p className="text-xs text-gray-600">Max Savings</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">10K+</p>
              <p className="text-xs text-gray-600">Happy Customers</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}