import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

interface TestimonialProps {
  quote: string;
  author: string;
  image: string;
  rating: number;
  service: string;
}

const testimonials: TestimonialProps[] = [
  {
    quote: "The staff at Luxe Salon made me feel so welcome and comfortable. My haircut was absolutely perfect, and I've received so many compliments. I won't go anywhere else now!",
    author: "Emma Thompson",
    image: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    rating: 5,
    service: "Haircut & Styling"
  },
  {
    quote: "I've been searching for the perfect colorist for years, and I finally found one at Luxe Salon. Marcus understood exactly what I wanted and delivered results beyond my expectations.",
    author: "Michael Rodriguez",
    image: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    rating: 5,
    service: "Hair Coloring"
  },
  {
    quote: "The facial I received from Olivia was transformative. She customized everything to my skin's needs, and the results were immediate. My skin has never looked better!",
    author: "Jessica Wong",
    image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    rating: 5,
    service: "Signature Facial"
  },
  {
    quote: "From the moment I walked in, the experience was luxurious. The massage was deeply relaxing, and the staff went above and beyond to ensure my comfort. A true escape!",
    author: "David Parker",
    image: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    rating: 4,
    service: "Hot Stone Massage"
  }
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };
  
  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };
  
  return (
    <section className="section bg-primary-900 text-white">
      <div className="container">
        <h2 className="section-title text-white">What Our Clients Say</h2>
        <p className="section-subtitle text-primary-100">
          We pride ourselves on delivering exceptional service and results.
          Here's what some of our clients have to say about their experience at Luxe Salon.
        </p>
        
        <div className="mt-12 relative">
          {/* Navigation buttons */}
          <button
            className="absolute top-1/2 left-4 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors md:left-8"
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            className="absolute top-1/2 right-4 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors md:right-8"
            onClick={nextTestimonial}
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
          
          {/* Testimonial slider */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div key={index} className="min-w-full px-4">
                  <div className="max-w-3xl mx-auto bg-primary-800/50 rounded-lg p-8 md:p-12">
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden flex-shrink-0">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.author}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      
                      <div>
                        <div className="flex mb-4">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-400'}`} 
                            />
                          ))}
                        </div>
                        
                        <blockquote className="text-xl italic mb-6">
                          "{testimonial.quote}"
                        </blockquote>
                        
                        <div>
                          <p className="font-medium text-lg">{testimonial.author}</p>
                          <p className="text-primary-200">{testimonial.service}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Dots indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-white' : 'bg-white/30 hover:bg-white/50'
                }`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};