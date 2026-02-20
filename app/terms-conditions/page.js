import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { FileText, CheckCircle, AlertCircle, Scale } from 'lucide-react';

export const metadata = {
  title: 'Terms & Conditions - FLIGHTOFAIR',
  description: 'Read FLIGHTOFAIR terms and conditions for using our flight search and booking services.',
};

export default function TermsConditionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <section className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Scale className="w-20 h-20 mx-auto mb-4" />
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Terms & Conditions</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Please read these terms carefully before using our services
          </p>
          <p className="text-sm mt-4 opacity-90">Effective Date: January 1, 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Agreement to Terms</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  By accessing and using FLIGHTOFAIR.COM ("Website"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to these Terms & Conditions, please do not use our services.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <FileText className="w-8 h-8 text-cyan-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Use of Services</h2>
                    <div className="space-y-4 text-gray-700">
                      <p><strong>Flight Search Services:</strong></p>
                      <ul className="list-disc ml-6 space-y-2">
                        <li>FLIGHTOFAIR is a meta search engine that compares flight prices from multiple airlines</li>
                        <li>We display flight options to help you find the best deals</li>
                        <li>Actual bookings are processed through our partner airlines and travel agencies</li>
                        <li>Prices displayed are subject to availability and may change</li>
                      </ul>
                      
                      <p className="mt-4"><strong>User Responsibilities:</strong></p>
                      <ul className="list-disc ml-6 space-y-2">
                        <li>You must be at least 18 years old to use our services</li>
                        <li>You agree to provide accurate and complete information</li>
                        <li>You are responsible for maintaining the confidentiality of your account</li>
                        <li>You agree not to use our services for any unlawful purpose</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Booking and Payment</h2>
                    <div className="space-y-3 text-gray-700">
                      <p><strong>Booking Process:</strong></p>
                      <ul className="list-disc ml-6 space-y-2">
                        <li>When you request a booking, we connect you with our partner airlines</li>
                        <li>All bookings are subject to airline and fare rule restrictions</li>
                        <li>Confirmation is provided once payment is successfully processed</li>
                        <li>You will receive a booking confirmation via email</li>
                      </ul>
                      
                      <p className="mt-4"><strong>Payment Terms:</strong></p>
                      <ul className="list-disc ml-6 space-y-2">
                        <li>All prices are displayed in USD unless otherwise stated</li>
                        <li>Payment must be made in full at the time of booking</li>
                        <li>We accept major credit cards and debit cards</li>
                        <li>Additional fees may apply (baggage, seat selection, etc.)</li>
                        <li>Service fees are non-refundable</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <AlertCircle className="w-8 h-8 text-orange-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Pricing and Availability</h2>
                    <div className="space-y-3 text-gray-700">
                      <ul className="list-disc ml-6 space-y-2">
                        <li>All prices are subject to change without notice</li>
                        <li>Displayed prices may not include taxes, fees, and charges</li>
                        <li>We strive to ensure price accuracy but cannot guarantee it</li>
                        <li>Flight availability is subject to confirmation from airlines</li>
                        <li>We reserve the right to correct pricing errors</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Intellectual Property</h2>
                <div className="space-y-3 text-gray-700">
                  <p>All content on this website, including but not limited to:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Text, graphics, logos, images</li>
                    <li>Software and code</li>
                    <li>Flight search functionality</li>
                    <li>Design and layout</li>
                  </ul>
                  <p className="mt-3">
                    ...is the property of FLIGHTOFAIR and is protected by copyright, trademark, and other intellectual property laws. Unauthorized use is prohibited.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Limitation of Liability</h2>
                <div className="space-y-3 text-gray-700">
                  <p>FLIGHTOFAIR shall not be liable for:</p>
                  <ul className="list-disc ml-6 space-y-2">
                    <li>Flight delays, cancellations, or changes made by airlines</li>
                    <li>Loss, damage, or injury during travel</li>
                    <li>Indirect, incidental, or consequential damages</li>
                    <li>Errors or omissions in flight information</li>
                    <li>Technical issues or website downtime</li>
                    <li>Third-party services (airlines, hotels, car rentals)</li>
                  </ul>
                  <p className="mt-3 font-semibold">
                    Our maximum liability is limited to the amount you paid for our services.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Third-Party Links</h2>
                <p className="text-gray-700 leading-relaxed">
                  Our website may contain links to third-party websites (airlines, booking partners). We are not responsible for the content, privacy policies, or practices of these external sites. Use of third-party websites is at your own risk.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Modifications to Terms</h2>
                <p className="text-gray-700 leading-relaxed">
                  We reserve the right to modify these Terms & Conditions at any time. Changes will be effective immediately upon posting on this page. Your continued use of our services after changes are posted constitutes acceptance of the modified terms.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Governing Law</h2>
                <p className="text-gray-700 leading-relaxed">
                  These Terms & Conditions shall be governed by and construed in accordance with the laws of the United States. Any disputes arising from these terms shall be resolved in the courts of the United States.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Contact Information</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  For questions about these Terms & Conditions, please contact us:
                </p>
                <div className="space-y-2 text-gray-700">
                  <p><strong>Email:</strong> <a href="mailto:legal@flightofair.com" className="text-cyan-600 hover:underline">legal@flightofair.com</a></p>
                  <p><strong>Phone:</strong> <a href="tel:+18667546094" className="text-cyan-600 hover:underline">+1-866-754-6094</a></p>
                  <p><strong>Website:</strong> www.flightofair.com</p>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white shadow-2xl">
              <CardContent className="p-8 text-center">
                <h3 className="text-3xl font-bold mb-4">Have Questions?</h3>
                <p className="text-xl mb-6">Our legal team is here to help</p>
                <a 
                  href="tel:+18667546094"
                  className="inline-block bg-white text-blue-700 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
                >
                  Contact Us: +1-866-754-6094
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