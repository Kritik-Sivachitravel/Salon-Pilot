import React from 'react';
import { Link } from './Link';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-primary-950 text-white">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-serif mb-4">Luxe Salon</h3>
            <p className="text-gray-300 mb-6">
              Where beauty meets excellence. Our team of expert stylists is dedicated to helping you look and feel your best.
            </p>
            <div className="flex space-x-4">
              <Link href="https://facebook.com" className="text-white hover:text-accent-400 transition-colors" aria-label="Facebook">
                <Facebook size={20} />
              </Link>
              <Link href="https://instagram.com" className="text-white hover:text-accent-400 transition-colors" aria-label="Instagram">
                <Instagram size={20} />
              </Link>
              <Link href="https://twitter.com" className="text-white hover:text-accent-400 transition-colors" aria-label="Twitter">
                <Twitter size={20} />
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-4">Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services/hair" className="text-gray-300 hover:text-white transition-colors">
                  Hair
                </Link>
              </li>
              <li>
                <Link href="/services/skin" className="text-gray-300 hover:text-white transition-colors">
                  Skin
                </Link>
              </li>
              <li>
                <Link href="/services/nails" className="text-gray-300 hover:text-white transition-colors">
                  Nails
                </Link>
              </li>
              <li>
                <Link href="/services/makeup" className="text-gray-300 hover:text-white transition-colors">
                  Makeup
                </Link>
              </li>
              <li>
                <Link href="/services/spa" className="text-gray-300 hover:text-white transition-colors">
                  Spa
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="text-gray-300 hover:text-white transition-colors">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-gray-300 hover:text-white transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/booking" className="text-gray-300 hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/gift-cards" className="text-gray-300 hover:text-white transition-colors">
                  Gift Cards
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-300 hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-4">Contact</h4>
            <address className="not-italic">
              <p className="mb-2">123 Beauty Street</p>
              <p className="mb-2">New York, NY 10001</p>
              <p className="mb-4">United States</p>
              <p className="mb-2">
                <Link href="tel:+12125551234" className="text-gray-300 hover:text-white transition-colors">
                  (212) 555-1234
                </Link>
              </p>
              <p>
                <Link href="mailto:info@luxesalon.com" className="text-gray-300 hover:text-white transition-colors">
                  info@luxesalon.com
                </Link>
              </p>
            </address>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">&copy; {currentYear} Luxe Salon. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
            <Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">
              Terms of Service
            </Link>
            <Link href="/sitemap" className="text-gray-400 hover:text-white text-sm transition-colors">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};