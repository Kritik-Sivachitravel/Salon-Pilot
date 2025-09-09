import React from 'react';
import { Link } from '../../components/Link';

export const SpaPage: React.FC = () => {
  return (
    <main className="pt-24">
      <section className="section">
        <div className="container">
          <h1 className="text-4xl font-serif mb-8">Spa Services</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <img 
                src="https://images.pexels.com/photos/3997391/pexels-photo-3997391.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Spa Treatment"
                className="rounded-lg w-full aspect-[4/3] object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-2xl mb-6">Luxury Spa Treatments</h2>
              <p className="text-gray-700 mb-6">
                Indulge in our rejuvenating spa treatments designed to relax, restore, and revitalize your body and mind.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium mb-3">Massage Therapy</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Swedish Massage (60/90 min) - $95/$135</li>
                    <li>Deep Tissue Massage (60/90 min) - $105/$145</li>
                    <li>Hot Stone Massage (75 min) - $125</li>
                    <li>Prenatal Massage (60 min) - $95</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Body Treatments</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Body Scrub - $85</li>
                    <li>Body Wrap - $95</li>
                    <li>Detox Treatment - $115</li>
                    <li>Aromatherapy Treatment - $75</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Spa Packages</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Signature Spa Day - $245</li>
                    <li>Couples Retreat - $375</li>
                    <li>Bridal Package - $395</li>
                    <li>Stress Relief Package - $225</li>
                  </ul>
                </div>
              </div>
              
              <div className="mt-8">
                <Link href="/booking" className="btn btn-primary">
                  Book Your Appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};