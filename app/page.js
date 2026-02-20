'use client';

import Header from '@/components/Header';
import Hero from '@/components/Hero';
import PopularRoutes from '@/components/PopularRoutes';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <PopularRoutes />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </div>
  );
}