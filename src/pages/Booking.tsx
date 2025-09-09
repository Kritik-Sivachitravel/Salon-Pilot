// src/pages/Booking.tsx
import React from 'react';
import { useLocation } from 'react-router-dom';
import { BookingForm } from '../components/BookingForm';

export const BookingPage: React.FC = () => {
  // pull through any pre‑selected service or stylist from react‑router state
  const location = useLocation<{
    service?: string;
    stylist?: string;
  }>();
  const { service, stylist } = location.state || {};

  return (
    <main className="pt-24">
      <section className="section">
        <div className="container">
          <h1 className="text-4xl font-serif mb-8">Book an Appointment</h1>
          <p className="text-gray-700 mb-12 max-w-3xl">
            Schedule your next appointment with our talented team of professionals.{' '}
            Choose from our wide range of services and select a time that works best for you.
          </p>
          <BookingForm initialService={service} initialStylist={stylist} />
        </div>
      </section>
    </main>
  );
};
