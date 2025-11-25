import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Heart } from 'lucide-react';
import { NAV_ITEMS, PHONE_NUMBER, PHONE_HREF } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Section */}
          <NavLink to="/" className="flex items-center space-x-2 group">
            <div className="bg-brand-teal p-2 rounded-lg text-white transition-transform group-hover:scale-105">
              <Heart className="w-6 h-6 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-xl leading-none text-brand-teal uppercase tracking-wide">
                Project Dentists Care
              </span>
              <span className="text-xs text-brand-muted tracking-widest uppercase">
                Fort Myers, FL
              </span>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors hover:text-brand-teal ${
                    isActive ? 'text-brand-teal font-bold' : 'text-brand-dark'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a 
              href={PHONE_HREF}
              className="flex items-center px-5 py-2.5 rounded-full bg-brand-coral text-white text-sm font-bold shadow-lg hover:bg-red-500 transition-all hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Phone className="w-4 h-4 mr-2" />
              <span>{PHONE_NUMBER}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-dark hover:text-brand-teal focus:outline-none p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-3 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-lg text-base font-medium ${
                    isActive ? 'bg-brand-teal/10 text-brand-teal' : 'text-brand-dark hover:bg-gray-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-2">
              <a 
                href={PHONE_HREF}
                className="flex items-center justify-center w-full px-4 py-3 rounded-lg bg-brand-coral text-white font-bold"
              >
                <Phone className="w-4 h-4 mr-2" />
                Call Now: {PHONE_NUMBER}
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;