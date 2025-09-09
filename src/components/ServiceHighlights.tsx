import React from 'react';
import { Link } from './Link';
import { Scissors, Sparkles, Heart } from 'lucide-react';

interface ServiceProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
}

const ServiceCard: React.FC<ServiceProps> = ({ icon, title, description, link }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-soft hover-lift transition-all">
      <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-full mb-6">
        {icon}
      </div>
      <h3 className="text-xl font-medium mb-3">{title}</h3>
      <p className="text-gray-600 mb-6">{description}</p>
      <Link href={link} className="text-primary-600 font-medium hover:text-primary-700 inline-flex items-center">
        Learn more
        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </Link>
    </div>
  );
};

export const ServiceHighlights: React.FC = () => {
  const services = [
    {
      icon: <Scissors className="w-6 h-6" />,
      title: "Expert Hair Styling",
      description: "From classic cuts to trendy styles, our expert stylists create looks that enhance your natural beauty and fit your lifestyle.",
      link: "/services/hair"
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Rejuvenating Facials",
      description: "Our customized facial treatments cleanse, exfoliate, and hydrate your skin for a refreshed, radiant complexion.",
      link: "/services/skin"
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Luxury Spa Treatments",
      description: "Indulge in our premium spa treatments designed to relax, rejuvenate, and restore balance to your body and mind.",
      link: "/services/spa"
    }
  ];

  return (
    <section className="section bg-gray-50">
      <div className="container">
        <h2 className="section-title">Our Signature Services</h2>
        <p className="section-subtitle">
          At Luxe Salon, we offer a comprehensive range of premium beauty services 
          tailored to meet your individual needs and preferences.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              icon={service.icon} 
              title={service.title} 
              description={service.description} 
              link={service.link} 
            />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Link href="/services" className="btn btn-primary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};