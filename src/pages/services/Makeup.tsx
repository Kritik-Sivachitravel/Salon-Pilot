import React from 'react';
import { Link } from '../../components/Link';

export const MakeupPage: React.FC = () => {
  return (
    <main className="pt-24">
      <section className="section">
        <div className="container">
          <h1 className="text-4xl font-serif mb-8">Makeup Services</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <img 
                src="https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Makeup Application"
                className="rounded-lg w-full aspect-[4/3] object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-2xl mb-6">Professional Makeup Services</h2>
              <p className="text-gray-700 mb-6">
                Our makeup artists create stunning looks for any occasion using high-quality products that enhance your natural beauty.
              </p>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium mb-3">Special Occasion Makeup</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Bridal Makeup - $125</li>
                    <li>Special Event Makeup - $85</li>
                    <li>Prom/Homecoming - $75</li>
                    <li>Photo Shoot Makeup - $95</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Everyday Makeup</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>Natural Makeup Application - $65</li>
                    <li>Day-to-Night Makeup - $75</li>
                    <li>Express Makeup - $45</li>
                    <li>Eyes Only - $35</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-xl font-medium mb-3">Add-On Services</h3>
                  <ul className="list-disc list-inside text-gray-700 space-y-2">
                    <li>False Lash Application - $20</li>
                    <li>Makeup Lesson - $95</li>
                    <li>Touch-Up Service - $35</li>
                    <li>Airbrush Makeup - $30</li>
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