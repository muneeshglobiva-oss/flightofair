import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { XCircle, Clock, DollarSign, Phone, Info } from 'lucide-react';

export const metadata = {
  title: 'Cancellation Policy - FLIGHTOFAIR',
  description: 'Learn about FLIGHTOFAIR cancellation policy, refund process, and how to cancel or modify your flight booking.',
};

export default function CancellationPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <section className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <XCircle className="w-20 h-20 mx-auto mb-4" />
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Cancellation Policy</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Important information about canceling or modifying your booking
          </p>
          <p className="text-sm mt-4 opacity-90">Last Updated: January 1, 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8 shadow-xl border-2 border-orange-200">
              <CardContent className="p-8">
                <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg mb-6">
                  <div className="flex items-start gap-3">
                    <Info className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg text-orange-800 mb-2">Important Notice</h3>
                      <p className="text-orange-700">
                        Cancellation policies vary by airline, fare type, and route. Always review the specific fare rules before booking. Some tickets may be non-refundable.
                      </p>
                    </div>
                  </div>
                </div>
                
                <h2 className="text-3xl font-bold mb-6 text-gray-800">General Cancellation Policy</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  FLIGHTOFAIR acts as a intermediary between you and the airlines. All cancellations and refunds are subject to the airline's terms and conditions as well as the fare rules of your specific ticket.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Clock className="w-8 h-8 text-cyan-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Cancellation Timeframes</h2>
                    <div className="space-y-4">
                      <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                        <h3 className="font-bold text-green-800 mb-2">✓ 24-Hour Free Cancellation</h3>
                        <p className="text-gray-700">
                          Most U.S. domestic flights can be canceled within 24 hours of booking for a full refund, provided the booking was made at least 7 days before departure.
                        </p>
                      </div>
                      
                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h3 className="font-bold text-blue-800 mb-2">More than 7 Days Before Departure</h3>
                        <p className="text-gray-700">
                          Cancellation fees vary by airline and fare type. Refundable tickets: Full or partial refund minus service fees. Non-refundable tickets: May receive travel credit.
                        </p>
                      </div>
                      
                      <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                        <h3 className="font-bold text-orange-800 mb-2">Within 7 Days of Departure</h3>
                        <p className="text-gray-700">
                          Higher cancellation fees apply. Non-refundable tickets typically provide travel credit only (minus fees).
                        </p>
                      </div>
                      
                      <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                        <h3 className="font-bold text-red-800 mb-2">✗ After Departure / No-Show</h3>
                        <p className="text-gray-700">
                          No refund available. Some airlines may allow rebooking with change fees.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <DollarSign className="w-8 h-8 text-purple-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Refund Process</h2>
                    <div className="space-y-3 text-gray-700">
                      <p><strong>Processing Time:</strong></p>
                      <ul className="list-disc ml-6 space-y-2">
                        <li>Credit card refunds: 7-20 business days after approval</li>
                        <li>Debit card refunds: 7-20 business days after approval</li>
                        <li>Original payment method will be credited</li>
                      </ul>
                      
                      <p className="mt-4"><strong>Refund Amount:</strong></p>
                      <ul className="list-disc ml-6 space-y-2">
                        <li>Refundable Tickets: Full fare minus cancellation fees</li>
                        <li>Non-refundable Tickets: Service fees are non-refundable; may receive travel credit</li>
                        <li>Airline-imposed fees and taxes may be refunded depending on fare rules</li>
                        <li>FLIGHTOFAIR service fees are generally non-refundable</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">How to Cancel Your Booking</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-cyan-100 text-cyan-700 font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">1</div>
                    <div>
                      <p className="font-semibold text-gray-800">Contact Our Support Team</p>
                      <p className="text-gray-600">Call us at <a href="tel:+18667546094" className="text-cyan-600 font-semibold hover:underline">+1-866-754-6094</a> (Available 24/7)</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-100 text-purple-700 font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">2</div>
                    <div>
                      <p className="font-semibold text-gray-800">Provide Booking Information</p>
                      <p className="text-gray-600">Have your booking reference number and passenger details ready</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="bg-blue-100 text-blue-700 font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">3</div>
                    <div>
                      <p className="font-semibold text-gray-800">Review Cancellation Fees</p>
                      <p className="text-gray-600">Our team will inform you of applicable fees and refund amount</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 text-green-700 font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">4</div>
                    <div>
                      <p className="font-semibold text-gray-800">Receive Confirmation</p>
                      <p className="text-gray-600">You'll receive an email confirmation once cancellation is processed</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Flight Changes & Modifications</h2>
                <div className="space-y-3 text-gray-700">
                  <p>If you need to change your flight instead of canceling:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Contact us at least 24 hours before departure</li>
                    <li>Change fees vary by airline and fare type</li>
                    <li>Fare difference may apply if new flight is more expensive</li>
                    <li>Same-day changes may be available (subject to availability and fees)</li>
                    <li>Name changes are generally not permitted</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Special Circumstances</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 mb-2">Medical Emergencies</h3>
                    <p className="text-gray-700">
                      In case of medical emergencies, contact us immediately. Documentation may be required. Some airlines offer waivers for medical emergencies.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 mb-2">Airline-Initiated Cancellations</h3>
                    <p className="text-gray-700">
                      If the airline cancels your flight, you're entitled to a full refund or rebooking at no additional cost.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-bold text-lg text-gray-800 mb-2">Travel Insurance</h3>
                    <p className="text-gray-700">
                      We recommend purchasing travel insurance for added protection against unforeseen circumstances.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Important Notes</h2>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>Cancellation policies are subject to change by airlines</li>
                  <li>Always read fare rules before booking</li>
                  <li>Group bookings may have different cancellation policies</li>
                  <li>Award tickets have separate cancellation rules</li>
                  <li>Refunds are processed according to the original payment method</li>
                  <li>Service fees charged by FLIGHTOFAIR are generally non-refundable</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white shadow-2xl">
              <CardContent className="p-8 text-center">
                <Phone className="w-16 h-16 mx-auto mb-4" />
                <h3 className="text-3xl font-bold mb-4">Need to Cancel or Modify Your Booking?</h3>
                <p className="text-xl mb-6">Our team is available 24/7 to assist you</p>
                <a 
                  href="tel:+18667546094"
                  className="inline-block bg-white text-blue-700 font-bold px-10 py-5 rounded-full text-xl hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
                >
                  Call Now: +1-866-754-6094
                </a>
                <p className="text-sm mt-4 opacity-90">Have your booking reference ready</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}