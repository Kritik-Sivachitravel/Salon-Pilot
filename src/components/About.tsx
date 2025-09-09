import React from 'react';
import { Link } from 'react-router-dom';

export const About: React.FC = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="mb-6">About Luxe Salon</h2>
            <p className="text-gray-700 mb-6">
              Founded in 2010, Luxe Salon has established itself as a premier destination for those seeking exceptional beauty services in a serene and luxurious environment.
            </p>
            <p className="text-gray-700 mb-6">
              Our team of highly skilled professionals is passionate about their craft and committed to staying at the forefront of industry trends and techniques. We take pride in offering personalized services that enhance your natural beauty and boost your confidence.
            </p>
            <p className="text-gray-700 mb-8">
              At Luxe Salon, we believe that self-care is essential, not optional. Our mission is to provide a sanctuary where you can escape the stresses of everyday life and indulge in treatments that not only make you look good but feel amazing too.
            </p>
            <Link href="/about" className="btn btn-primary">
              Learn More About Us
            </Link>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="aspect-[3/4] rounded-lg overflow-hidden">
              <img 
                src="https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Luxe Salon Interior" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-2/3 aspect-square rounded-lg overflow-hidden border-8 border-white shadow-medium">
              <img 
                src="https://images.pexels.com/photos/3738340/pexels-photo-3738340.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Stylist at work" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};