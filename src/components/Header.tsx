import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link } from './Link';

interface NavItem {
  title: string;
  href: string;
  submenu?: { title: string; href: string }[];
}

const navItems: NavItem[] = [
  { title: 'Home', href: '/' },
  { 
    title: 'Services', 
    href: '/services',
    submenu: [
      { title: 'Hair', href: '/services/hair' },
      { title: 'Skin', href: '/services/skin' },
      { title: 'Nails', href: '/services/nails' },
      { title: 'Makeup', href: '/services/makeup' },
      { title: 'Spa', href: '/services/spa' },
    ]
  },
  { title: 'Our Team', href: '/team' },
  { title: 'Gallery', href: '/gallery' },
  { title: 'Gift Cards', href: '/gift-cards' },
  { title: 'About', href: '/about' },
  { title: 'Contact', href: '/contact' },
];

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY;
      setScrollPosition(position);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleDropdown = (title: string) => {
    if (activeDropdown === title) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(title);
    }
  };

  const handleNavClick = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  const isScrolled = scrollPosition > 50;

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-soft py-2' : 'bg-black/20 backdrop-blur-sm py-4'
      }`}
    >
      <div className="container flex items-center justify-between">
        <Link href="/" className="relative z-10" onClick={handleNavClick}>
          <h1 className={`font-serif font-bold text-2xl ${isScrolled ? 'text-primary-900' : 'text-white'}`}>
            Luxe Salon
          </h1>
        </Link>
        
        <nav className="hidden lg:block">
          <ul className="flex items-center space-x-8">
            {navItems.map((item) => (
              <li key={item.title} className="relative group">
                {item.submenu ? (
                  <>
                    <button
                      className={`flex items-center font-medium focus:outline-none group ${
                        isScrolled ? 'text-primary-900 hover:text-primary-700' : 'text-white hover:text-gray-200'
                      }`}
                      onClick={() => toggleDropdown(item.title)}
                    >
                      {item.title}
                      <ChevronDown className="ml-1 w-4 h-4" />
                    </button>
                    <div className={`absolute left-0 mt-2 w-48 bg-white rounded-md shadow-medium overflow-hidden transition-all duration-300 ${
                      activeDropdown === item.title ? 'opacity-100 visible' : 'opacity-0 invisible'
                    }`}>
                      <ul className="py-2">
                        {item.submenu.map((subitem) => (
                          <li key={subitem.title}>
                            <Link
                              href={subitem.href}
                              className="block px-4 py-2 text-sm text-gray-800 hover:bg-primary-50"
                              onClick={handleNavClick}
                            >
                              {subitem.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link
                    href={item.href}
                    className={`font-medium ${
                      isScrolled ? 'text-primary-900 hover:text-primary-700' : 'text-white hover:text-gray-200'
                    }`}
                    onClick={handleNavClick}
                  >
                    {item.title}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Link 
            href="/booking" 
            className={`btn ${isScrolled ? 'btn-primary' : 'bg-white text-primary-900 hover:bg-gray-100'}`}
            onClick={handleNavClick}
          >
            Book Appointment
          </Link>
        </div>

        <button
          className="lg:hidden z-20"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-gray-800" />
          ) : (
            <Menu className={`w-6 h-6 ${isScrolled ? 'text-primary-900' : 'text-white'}`} />
          )}
        </button>

        {/* Mobile menu */}
        <div className={`fixed inset-0 bg-white z-10 transition-transform duration-300 lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}>
          <div className="flex flex-col h-full pt-20 px-6 pb-6">
            <nav className="flex-1">
              <ul className="space-y-6">
                {navItems.map((item) => (
                  <li key={item.title}>
                    {item.submenu ? (
                      <div className="space-y-3">
                        <button
                          className="flex items-center text-lg font-medium text-primary-900"
                          onClick={() => toggleDropdown(item.title)}
                        >
                          {item.title}
                          <ChevronDown className={`ml-1 w-5 h-5 transition-transform ${
                            activeDropdown === item.title ? 'rotate-180' : 'rotate-0'
                          }`} />
                        </button>
                        <div className={`pl-4 space-y-2 transition-all duration-300 ${
                          activeDropdown === item.title ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                        }`}>
                          {item.submenu.map((subitem) => (
                            <Link
                              key={subitem.title}
                              href={subitem.href}
                              className="block text-gray-600 hover:text-primary-700"
                              onClick={handleNavClick}
                            >
                              {subitem.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-lg font-medium text-primary-900 hover:text-primary-700"
                        onClick={handleNavClick}
                      >
                        {item.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-auto">
              <Link 
                href="/booking" 
                className="btn btn-primary w-full justify-center"
                onClick={handleNavClick}
              >
                Book Appointment
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};