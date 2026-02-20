import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Shield, Lock, Eye, Database, Users, FileText } from 'lucide-react';

export const metadata = {
  title: 'Privacy Policy - FLIGHTOFAIR',
  description: 'Read FLIGHTOFAIR privacy policy to understand how we collect, use, and protect your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      <section className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <Shield className="w-20 h-20 mx-auto mb-4" />
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Your Privacy is Our Priority
          </p>
          <p className="text-sm mt-4 opacity-90">Last Updated: January 1, 2026</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-800">Introduction</h2>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Welcome to FLIGHTOFAIR.COM. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you about how we handle your personal data when you visit our website and tell you about your privacy rights.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Database className="w-8 h-8 text-cyan-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Information We Collect</h2>
                    <div className="space-y-4 text-gray-700">
                      <p><strong>Personal Information:</strong> When you use our flight search services or contact us, we may collect:</p>
                      <ul className="list-disc ml-6 space-y-2">
                        <li>Full name</li>
                        <li>Email address</li>
                        <li>Phone number</li>
                        <li>Travel preferences (departure/arrival airports, dates, cabin class)</li>
                        <li>Payment information (processed securely through third-party processors)</li>
                      </ul>
                      <p className="mt-4"><strong>Automatically Collected Information:</strong></p>
                      <ul className="list-disc ml-6 space-y-2">
                        <li>IP address</li>
                        <li>Browser type and version</li>
                        <li>Device information</li>
                        <li>Pages visited and time spent</li>
                        <li>Referring website</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Eye className="w-8 h-8 text-purple-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">How We Use Your Information</h2>
                    <div className="space-y-3 text-gray-700">
                      <p>We use the information we collect to:</p>
                      <ul className="list-disc ml-6 space-y-2">
                        <li>Process your flight search requests and bookings</li>
                        <li>Provide customer support and respond to your inquiries</li>
                        <li>Send booking confirmations and travel updates</li>
                        <li>Improve our website and services</li>
                        <li>Send promotional offers and deals (with your consent)</li>
                        <li>Comply with legal obligations</li>
                        <li>Prevent fraud and enhance security</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Lock className="w-8 h-8 text-orange-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Data Security</h2>
                    <p className="text-gray-700 leading-relaxed">
                      We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. This includes:
                    </p>
                    <ul className="list-disc ml-6 space-y-2 mt-3 text-gray-700">
                      <li>SSL/TLS encryption for data transmission</li>
                      <li>Secure database storage with encryption</li>
                      <li>Regular security audits and updates</li>
                      <li>Limited access to personal data (need-to-know basis)</li>
                      <li>Employee training on data protection</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <Users className="w-8 h-8 text-blue-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Sharing Your Information</h2>
                    <p className="text-gray-700 leading-relaxed mb-3">
                      We may share your personal information with:
                    </p>
                    <ul className="list-disc ml-6 space-y-2 text-gray-700">
                      <li><strong>Airlines and Travel Partners:</strong> To process your bookings</li>
                      <li><strong>Payment Processors:</strong> To handle transactions securely</li>
                      <li><strong>Service Providers:</strong> Who help us operate our website and services</li>
                      <li><strong>Legal Authorities:</strong> When required by law or to protect our rights</li>
                    </ul>
                    <p className="text-gray-700 mt-3">
                      We do not sell your personal information to third parties for marketing purposes.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-start gap-4 mb-4">
                  <FileText className="w-8 h-8 text-green-600 flex-shrink-0" />
                  <div>
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Your Rights</h2>
                    <p className="text-gray-700 mb-3">You have the right to:</p>
                    <ul className="list-disc ml-6 space-y-2 text-gray-700">
                      <li><strong>Access:</strong> Request copies of your personal data</li>
                      <li><strong>Rectification:</strong> Request correction of inaccurate data</li>
                      <li><strong>Erasure:</strong> Request deletion of your personal data</li>
                      <li><strong>Restriction:</strong> Request restriction of processing</li>
                      <li><strong>Objection:</strong> Object to our processing of your data</li>
                      <li><strong>Data Portability:</strong> Request transfer of your data</li>
                      <li><strong>Withdraw Consent:</strong> Withdraw consent at any time</li>
                    </ul>
                    <p className="text-gray-700 mt-4">
                      To exercise these rights, contact us at: <a href="mailto:privacy@flightofair.com" className="text-cyan-600 font-semibold hover:underline">privacy@flightofair.com</a>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Cookies</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  We use cookies and similar tracking technologies to improve your browsing experience. Cookies help us:
                </p>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>Remember your preferences</li>
                  <li>Understand how you use our website</li>
                  <li>Provide personalized content</li>
                  <li>Analyze website traffic</li>
                </ul>
                <p className="text-gray-700 mt-3">
                  You can control cookies through your browser settings.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Children's Privacy</h2>
                <p className="text-gray-700 leading-relaxed">
                  Our services are not directed to children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately.
                </p>
              </CardContent>
            </Card>

            <Card className="mb-8 shadow-xl">
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Changes to This Policy</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last Updated" date. We encourage you to review this policy periodically.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white shadow-2xl">
              <CardContent className="p-8 text-center">
                <h3 className="text-3xl font-bold mb-4">Questions About Our Privacy Policy?</h3>
                <p className="text-xl mb-6">Contact our privacy team for assistance</p>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                  <a 
                    href="mailto:privacy@flightofair.com"
                    className="inline-block bg-white text-blue-700 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
                  >
                    privacy@flightofair.com
                  </a>
                  <a 
                    href="tel:+18667546094"
                    className="inline-block bg-white/10 backdrop-blur-sm border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white/20 transition-all"
                  >
                    +1-866-754-6094
                  </a>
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