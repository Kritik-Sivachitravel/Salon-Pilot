import React from 'react';
import { Hero } from '../components/Hero';
import { ServiceHighlights } from '../components/ServiceHighlights';
import { About } from '../components/About';
import { Gallery } from '../components/Gallery';
import { TeamShowcase } from '../components/TeamShowcase';
import { Testimonials } from '../components/Testimonials';
import { BookingForm } from '../components/BookingForm';

export const Home: React.FC = () => {
  return (
    <main>
      <Hero />
      <ServiceHighlights />
      <About />
      <Gallery />
      <TeamShowcase />
      <Testimonials />
      <BookingForm />
    </main>
  );
};