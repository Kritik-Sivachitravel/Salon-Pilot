import React from 'react';
import { Link } from '../../components/Link';

export const SkinPage: React.FC = () => {
  return (
    <main className="pt-24">
      <section className="section">
        <div className="container">
          <h1 className="text-4xl font-serif mb-8">Skin Services</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <img 
                src="https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Facial Treatment"
                className="rounded-lg w-full aspect-[4/3] object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-2xl mb-6">Professional Skincare Services</h2>
              <p className="text-gray-700 mb-6">
                Our expert estheticians provide customized skincare treatments to address your specific concerns and help you achieve healthy, glowing skin.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium mb-3">Facial Treatments</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Signature Facial - $85</li>
                    <li>Deep Cleansing Facial - $95</li>
                    <li>Anti-Aging Facial - $115</li>
                    <li>Hydrating Facial - $95</li>
                    <li>Teen Facial - $75</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Advanced Treatments</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Chemical Peel - $125+</li>
                    <li>Microdermabrasion - $95</li>
                    <li>LED Light Therapy - $75</li>
                    <li>Oxygen Treatment - $85</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Add-On Services</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Eye Treatment - $25</li>
                    <li>Neck Treatment - $30</li>
                    <li>Extractions - $20</li>
                    <li>Mask Upgrade - $15</li>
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