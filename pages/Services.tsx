import React from 'react';
import { motion } from 'framer-motion';
import { Check, AlertCircle, Clock } from 'lucide-react';
import { SERVICES, PHONE_HREF } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pt-24 pb-16 min-h-screen bg-brand-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-display font-bold text-brand-dark mb-4">Our Services</h1>
          <p className="text-xl text-brand-muted">
            We prioritize essential dental treatments to restore function and eliminate pain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-white rounded-2xl p-8 shadow-sm border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
                service.comingSoon ? 'border-dashed border-gray-300 bg-gray-50' : 'border-gray-100'
              }`}
            >
              {service.comingSoon && (
                <div className="absolute top-4 right-4 bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded-full uppercase tracking-wide">
                  Coming Soon
                </div>
              )}
              
              <h3 className={`text-2xl font-bold mb-4 ${service.comingSoon ? 'text-gray-500' : 'text-brand-dark'}`}>
                {service.title}
              </h3>
              
              <p className="text-brand-muted mb-6 h-auto min-h-[3rem]">
                {service.summary}
              </p>

              <div className="space-y-3 mb-8">
                {service.bullets.map((bullet, idx) => (
                  <div key={idx} className="flex items-start text-sm">
                    {service.comingSoon ? (
                      <Clock className="w-4 h-4 text-orange-400 mr-2 mt-0.5 shrink-0" />
                    ) : (
                      <Check className="w-4 h-4 text-brand-teal mr-2 mt-0.5 shrink-0" />
                    )}
                    <span className="text-gray-600">{bullet}</span>
                  </div>
                ))}
              </div>

              <div className="mt-auto">
                {service.comingSoon ? (
                  <button disabled className="w-full py-3 bg-gray-200 text-gray-400 font-bold rounded-lg cursor-not-allowed">
                    Join Waitlist
                  </button>
                ) : (
                  <a 
                    href={PHONE_HREF}
                    className="block w-full text-center py-3 bg-brand-teal text-white font-bold rounded-lg hover:bg-teal-700 transition-colors"
                  >
                    Schedule Now
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Pricing/Eligibility Note */}
        <div className="mt-16 bg-blue-50 border border-blue-100 rounded-xl p-6 flex flex-col md:flex-row items-start gap-4">
          <AlertCircle className="w-6 h-6 text-blue-600 shrink-0 mt-1" />
          <div>
            <h4 className="font-bold text-blue-900 text-lg mb-2">Important Information About Fees</h4>
            <p className="text-blue-800/80 text-sm leading-relaxed">
              We operate on a low-cost model to make dental care accessible. Fees are determined based on procedure type and financial eligibility. Please bring proof of income (pay stubs, tax return, or assistance letter) to your first appointment for verification.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;