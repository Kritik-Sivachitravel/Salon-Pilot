import React from 'react';
import { Link } from './Link';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center">
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('https://images.pexels.com/photos/3993444/pexels-photo-3993444.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
          filter: 'brightness(0.7)'
        }}
      ></div>
      
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
      
      <div className="container relative z-10">
        <div className="max-w-2xl fade-in">
          <h1 className="text-white font-serif mb-6">
            Discover Your True Beauty
          </h1>
          <p className="text-white/90 text-xl mb-8 max-w-lg">
            Experience luxury hair care, skincare, and spa services that transform and rejuvenate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/booking" className="btn btn-primary">
              Book Your Appointment
            </Link>
            <Link href="/services/hair" className="btn btn-secondary">
              Explore Our Services
            </Link>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-white text-sm mb-2">Scroll Down</span>
        <svg 
          className="w-6 h-6 text-white" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
};