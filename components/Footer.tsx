import React from 'react';
import { NavLink } from 'react-router-dom';
import { Heart, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { ADDRESS_DISPLAY, PHONE_NUMBER, PHONE_HREF, EMAIL_ADDRESS, NAV_ITEMS, HOURS } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Heart className="w-6 h-6 text-brand-teal fill-current" />
              <span className="font-display font-bold text-xl tracking-wide">
                PROJECT DENTISTS CARE
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Restoring oral health and dignity by delivering essential, low-cost dental care to underserved neighbors in Fort Myers.
            </p>
            <div className="pt-4">
              <NavLink 
                to="/contact" 
                className="inline-block bg-brand-teal text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-600 transition-colors"
              >
                Donate / Support
              </NavLink>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-display font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <NavLink to={item.path} className="text-gray-400 hover:text-brand-teal transition-colors text-sm">
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li>
                <NavLink to="/privacy" className="text-gray-400 hover:text-brand-teal transition-colors text-sm">
                  Privacy Policy
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-display font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start text-sm text-gray-400">
                <MapPin className="w-5 h-5 text-brand-teal mr-3 shrink-0 mt-0.5" />
                <span>{ADDRESS_DISPLAY}</span>
              </li>
              <li className="flex items-center text-sm text-gray-400">
                <Phone className="w-5 h-5 text-brand-teal mr-3 shrink-0" />
                <a href={PHONE_HREF} className="hover:text-white transition-colors">{PHONE_NUMBER}</a>
              </li>
              <li className="flex items-center text-sm text-gray-400">
                <Mail className="w-5 h-5 text-brand-teal mr-3 shrink-0" />
                <a href={`mailto:${EMAIL_ADDRESS}`} className="hover:text-white transition-colors break-all">
                  {EMAIL_ADDRESS}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-display font-bold mb-4 border-b border-gray-700 pb-2 inline-block">Clinic Hours</h3>
            <ul className="space-y-2">
              {HOURS.map((h, idx) => (
                <li key={idx} className="flex justify-between text-sm text-gray-400 border-b border-gray-800 pb-1 last:border-0">
                  <span className="font-medium">{h.day}</span>
                  <span>{h.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {currentYear} Project Dentists Care. All rights reserved.</p>
          <p className="mt-2 md:mt-0">
            Created and Maintained by Dunbar High Students (Historical Credit)
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;