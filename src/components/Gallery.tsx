import React, { useState } from 'react';
import { Link } from './Link';
import { X } from 'lucide-react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: "https://images.pexels.com/photos/3993329/pexels-photo-3993329.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    alt: "Woman with styled blonde hair",
    category: "Hair"
  },
  {
    id: 2,
    src: "https://images.pexels.com/photos/3993438/pexels-photo-3993438.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    alt: "Close-up of hair styling",
    category: "Hair"
  },
  {
    id: 3,
    src: "https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    alt: "Woman getting facial treatment",
    category: "Skin"
  },
  {
    id: 4,
    src: "https://images.pexels.com/photos/3997391/pexels-photo-3997391.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    alt: "Woman in spa setting",
    category: "Spa"
  },
  {
    id: 5,
    src: "https://images.pexels.com/photos/3997379/pexels-photo-3997379.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    alt: "Makeup application",
    category: "Makeup"
  },
  {
    id: 6,
    src: "https://images.pexels.com/photos/3997981/pexels-photo-3997981.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
    alt: "Nail art closeup",
    category: "Nails"
  }
];

export const Gallery: React.FC = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState<GalleryImage | null>(null);
  
  const openLightbox = (image: GalleryImage) => {
    setCurrentImage(image);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };
  
  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = '';
  };
  
  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Our Work</h2>
        <p className="section-subtitle">
          Browse through our gallery to see examples of our team's exceptional work
          and get inspired for your next visit.
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {galleryImages.map((image) => (
            <div 
              key={image.id} 
              className="group relative cursor-pointer overflow-hidden rounded-lg aspect-square"
              onClick={() => openLightbox(image)}
            >
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-white font-medium text-lg">{image.alt}</span>
                <span className="text-white/75">{image.category}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Link href="/gallery" className="btn btn-primary">
            View Full Gallery
          </Link>
        </div>
      </div>
      
      {/* Lightbox */}
      {lightboxOpen && currentImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
          <button 
            className="absolute top-4 right-4 text-white hover:text-gray-300 focus:outline-none"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          
          <div className="max-w-5xl w-full">
            <div className="relative pb-[75%]">
              <img 
                src={currentImage.src} 
                alt={currentImage.alt}
                className="absolute inset-0 w-full h-full object-contain"
              />
            </div>
            <div className="mt-4 text-center">
              <p className="text-white text-lg">{currentImage.alt}</p>
              <p className="text-gray-400">{currentImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};