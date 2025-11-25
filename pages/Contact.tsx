import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, AlertTriangle } from 'lucide-react';
import { ADDRESS_DISPLAY, PHONE_NUMBER, PHONE_HREF, EMAIL_ADDRESS, HOURS, MAP_LINK, ADDRESS_NOTE } from '../constants';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('success');
    // In a real app, this would send data to backend
  };

  return (
    <div className="pt-24 pb-16 bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-display font-bold text-center text-brand-dark mb-16">Contact & Visit Us</h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info Column */}
          <div className="space-y-8">
            {/* Address Card */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-start mb-4">
                <div className="bg-brand-teal/10 p-3 rounded-lg mr-4">
                  <MapPin className="w-6 h-6 text-brand-teal" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-dark mb-1">Our Location</h3>
                  <p className="text-brand-muted mb-2">{ADDRESS_DISPLAY}</p>
                  <a 
                    href={MAP_LINK} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-brand-teal font-bold text-sm hover:underline"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
              
              {/* Address Discrepancy Note */}
              <div className="bg-amber-50 border-l-4 border-amber-400 p-4 mt-4 rounded-r">
                <div className="flex">
                  <AlertTriangle className="h-5 w-5 text-amber-500 mr-2 shrink-0" />
                  <p className="text-xs text-amber-800 leading-tight font-medium">
                    {ADDRESS_NOTE}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Methods */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="space-y-6">
                <div className="flex items-center">
                  <div className="bg-brand-coral/10 p-3 rounded-lg mr-4">
                    <Phone className="w-6 h-6 text-brand-coral" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-dark mb-1">Phone</h3>
                    <a href={PHONE_HREF} className="text-xl text-brand-dark hover:text-brand-coral font-medium">
                      {PHONE_NUMBER}
                    </a>
                  </div>
                </div>
                <div className="flex items-center">
                  <div className="bg-blue-50 p-3 rounded-lg mr-4">
                    <Mail className="w-6 h-6 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-brand-dark mb-1">Email</h3>
                    <a href={`mailto:${EMAIL_ADDRESS}`} className="text-brand-muted hover:text-brand-dark break-all">
                      {EMAIL_ADDRESS}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center mb-6">
                 <Clock className="w-6 h-6 text-gray-400 mr-3" />
                 <h3 className="text-lg font-bold text-brand-dark">Clinic Hours</h3>
              </div>
              <ul className="space-y-3">
                {HOURS.map((h, i) => (
                  <li key={i} className="flex justify-between text-sm border-b border-gray-50 pb-2 last:border-0 last:pb-0">
                    <span className="font-medium text-brand-dark">{h.day}</span>
                    <span className="text-brand-muted">{h.hours}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-brand-dark">Send a Message</h2>
            
            {formStatus === 'success' ? (
              <div className="bg-green-50 text-green-800 p-6 rounded-xl text-center">
                <p className="font-bold text-lg mb-2">Message Sent!</p>
                <p>Thank you for contacting us. We will get back to you shortly.</p>
                <button 
                  onClick={() => setFormStatus('idle')}
                  className="mt-4 text-sm font-bold underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-brand-dark mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all"
                    placeholder="Jane Doe"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-brand-dark mb-2">Phone</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required 
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all"
                      placeholder="(239) ..."
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-brand-dark mb-2">Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all"
                      placeholder="jane@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="reason" className="block text-sm font-bold text-brand-dark mb-2">Reason for Inquiry</label>
                  <select 
                    id="reason"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all bg-white"
                  >
                    <option>General Question</option>
                    <option>Appointment Request</option>
                    <option>Eligibility Verification</option>
                    <option>Volunteer Opportunities</option>
                    <option>Donation / Partnership</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-brand-dark mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20 outline-none transition-all resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-brand-coral text-white font-bold rounded-lg hover:bg-red-500 shadow-md hover:shadow-lg transition-all"
                >
                  SendMessage
                </button>

                <p className="text-xs text-center text-gray-400 mt-4">
                  By submitting this form, you agree to be contacted regarding your inquiry.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;