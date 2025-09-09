import React from 'react';
import { Link } from '../../components/Link';

export const HairPage: React.FC = () => {
  return (
    <main className="pt-24">
      <section className="section">
        <div className="container">
          <h1 className="text-4xl font-serif mb-8">Hair Services</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <img 
                src="https://images.pexels.com/photos/3993444/pexels-photo-3993444.jpeg?auto=compress&cs=tinysrgb&w=1600" 
                alt="Hair Styling"
                className="rounded-lg w-full aspect-[4/3] object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-2xl mb-6">Expert Hair Care Services</h2>
              <p className="text-gray-700 mb-6">
                Our skilled stylists provide a comprehensive range of hair services tailored to your unique style and needs.
                From classic cuts to trendy styles, we ensure you leave our salon looking and feeling your best.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium mb-3">Haircuts & Styling</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Women's Haircut & Style - $65+</li>
                    <li>Men's Haircut & Style - $45+</li>
                    <li>Children's Haircut (12 & under) - $35+</li>
                    <li>Blowout & Style - $45+</li>
                    <li>Special Occasion Style - $75+</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Color Services</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Single Process Color - $75+</li>
                    <li>Highlights (Partial) - $95+</li>
                    <li>Highlights (Full) - $125+</li>
                    <li>Balayage - $150+</li>
                    <li>Color Correction - Consultation Required</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Treatments</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Deep Conditioning - $25+</li>
                    <li>Keratin Treatment - $250+</li>
                    <li>Brazilian Blowout - $200+</li>
                    <li>Scalp Treatment - $45+</li>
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