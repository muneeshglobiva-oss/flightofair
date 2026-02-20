import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { HelpCircle, Phone, Mail } from 'lucide-react';

export const metadata = {
  title: 'FAQ - Frequently Asked Questions | FLIGHTOFAIR',
  description: 'Find answers to frequently asked questions about booking cheap flights, last-minute deals, and flight search on FLIGHTOFAIR.com.',
};

export default function FAQPage() {
  const faqs = [
    {
      question: 'Where can I find cheap flight tickets at the lowest prices?',
      answer: 'The cheapest flight tickets can be found on FLIGHTOFAIR.COM by comparing multiple airlines\' flight prices. There, you can apply filters according to your preferences and get the best airfare for your journey.'
    },
    {
      question: 'How can I book cheap flight tickets?',
      answer: 'The most effective approach for flight booking is with FLIGHTOFAIR.COM. You can either visit our website and make reservations or connect with our reservations team over the call at +18667546094.'
    },
    {
      question: 'How can I find last-minute flight deals without paying extra?',
      answer: 'At FLIGHTOFAIR.COM travelers can avail flight tickets at the last minute with ease without any extra charges. In addition, we provide discounts and special offers, where travelers can fly affordably at the last minute too.'
    },
    {
      question: 'Which airlines offer the cheapest flights?',
      answer: 'Airlines categories as low cost and ultra low cost usually offer the cheapest flight tickets. You can discover an affordable carrier with ease by going through FLIGHTOFAIR.COM and scheduling a journey within your budget. Or else, you can give a ring at +18667546094 to the reservations desk.'
    },
    {
      question: 'Do you offer group booking discounts?',
      answer: 'Yes! FLIGHTOFAIR.COM offers special group airfare with unpublished fare deals. Contact our reservations team at +18667546094 for customized group booking solutions.'
    },
    {
      question: 'Can I set up price alerts for specific routes?',
      answer: 'Absolutely! You can subscribe to our price alert tool to receive notifications about deals, discounts, and coupons for specific airlines and routes.'
    },
    {
      question: 'What is the best time to book flights?',
      answer: 'Booking in advance typically offers the best prices. However, being flexible with your travel dates can also help you secure discounted airfare. Our team can guide you on the optimal booking time for your specific route.'
    },
    {
      question: 'Do you offer premium economy options?',
      answer: 'Yes! We offer premium economy options on distinct routes throughout the region, providing added comfort without the high cost of business class.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <HelpCircle className="w-20 h-20 mx-auto mb-4" />
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Find answers to common questions about booking cheap flights
          </p>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <Card key={index} className="hover:shadow-xl transition-shadow">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-gray-800 flex items-start gap-3">
                      <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                        Q
                      </span>
                      {faq.question}
                    </h3>
                    <p className="text-gray-700 ml-11 leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Contact CTA */}
            <Card className="mt-12 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white shadow-2xl">
              <CardContent className="p-8 text-center">
                <h3 className="text-3xl font-bold mb-4">Still Have Questions?</h3>
                <p className="text-xl mb-6">Our expert team is here to help you 24/7</p>
                <div className="flex flex-col md:flex-row gap-4 justify-center">
                  <a 
                    href="tel:+18667546094"
                    className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-full text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
                  >
                    <Phone className="w-5 h-5" />
                    +1-866-754-6094
                  </a>
                  <a 
                    href="mailto:support@flightofair.com"
                    className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-white/20 transition-all"
                  >
                    <Mail className="w-5 h-5" />
                    Email Us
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