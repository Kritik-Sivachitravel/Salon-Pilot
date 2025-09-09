import React from 'react';

export const AboutPage: React.FC = () => {
  return (
    <main className="pt-24">
      <section className="section">
        <div className="container">
          <h1 className="text-4xl font-serif mb-8">About Luxe Salon</h1>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <img 
                src="https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Luxe Salon Interior" 
                className="rounded-lg w-full"
              />
            </div>
            
            <div>
              <h2 className="text-2xl mb-4">Our Story</h2>
              <p className="mb-6">Founded in 2010, Luxe Salon has established itself as a premier destination for those seeking exceptional beauty services in a serene and luxurious environment.</p>
              
              <h2 className="text-2xl mb-4">Our Philosophy</h2>
              <p className="mb-6">We believe that every client deserves personalized attention and care. Our approach combines traditional techniques with modern innovations to deliver results that exceed expectations.</p>
              
              <h2 className="text-2xl mb-4">Our Commitment</h2>
              <p className="mb-6">We are committed to using only the finest products and maintaining the highest standards of hygiene and safety. Our team regularly undergoes training to stay current with the latest trends and techniques.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};