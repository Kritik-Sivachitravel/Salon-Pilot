import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { AboutPage } from './pages/About';
import { TeamPage } from './pages/Team';
import { GalleryPage } from './pages/Gallery';
import { ContactPage } from './pages/Contact';
import { BookingPage } from './pages/Booking';
import { GiftCardPage } from './pages/GiftCard';
import { HairPage } from './pages/services/Hair';
import { SkinPage } from './pages/services/Skin';
import { NailsPage } from './pages/services/Nails';
import { MakeupPage } from './pages/services/Makeup';
import { SpaPage } from './pages/services/Spa';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/gift-cards" element={<GiftCardPage />} />
          <Route path="/services/hair" element={<HairPage />} />
          <Route path="/services/skin" element={<SkinPage />} />
          <Route path="/services/nails" element={<NailsPage />} />
          <Route path="/services/makeup" element={<MakeupPage />} />
          <Route path="/services/spa" element={<SpaPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;