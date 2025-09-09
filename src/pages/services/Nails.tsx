import React from 'react';
import { Link } from '../../components/Link';

export const NailsPage: React.FC = () => {
  return (
    <main className="pt-24">
      <section className="section">
        <div className="container">
          <h1 className="text-4xl font-serif mb-8">Nail Services</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <img 
                src="https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Nail Services"
                className="rounded-lg w-full aspect-[4/3] object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-2xl mb-6">Professional Nail Care</h2>
              <p className="text-gray-700 mb-6">
                Our nail technicians provide exceptional manicure and pedicure services using premium products and sterilized equipment to ensure your comfort and satisfaction.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium mb-3">Manicure Services</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Classic Manicure - $25</li>
                    <li>Gel Manicure - $40</li>
                    <li>Luxury Manicure - $45</li>
                    <li>Polish Change - $15</li>
                    <li>Nail Art (per nail) - $5+</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Pedicure Services</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Classic Pedicure - $45</li>
                    <li>Gel Pedicure - $55</li>
                    <li>Luxury Pedicure - $65</li>
                    <li>Express Pedicure - $35</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Additional Services</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Paraffin Treatment - $15</li>
                    <li>Callus Treatment - $15</li>
                    <li>French Polish Add-On - $10</li>
                    <li>Gel Removal - $15</li>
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