import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { SERVICES, PHONE_HREF } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/193/1920/1080" 
            alt="Dental Clinic Interior" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-teal/90 to-brand-dark/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-block bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-sm font-semibold mb-6 tracking-wide uppercase border border-white/30">
              Serving Fort Myers Since 1993
            </div>
            <h1 className="font-display font-bold text-4xl md:text-6xl leading-tight mb-6 shadow-sm">
              Compassionate Dental Care <br className="hidden md:block"/>for Our Neighbors
            </h1>
            <p className="text-lg md:text-xl text-brand-offwhite/90 mb-10 max-w-2xl leading-relaxed">
              We provide essential dental services—extractions, emergency care, dentures, and more—for residents living below 200% of the federal poverty level.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={PHONE_HREF}
                className="inline-flex justify-center items-center px-8 py-4 bg-brand-coral text-white font-bold rounded-lg shadow-lg hover:bg-red-500 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                Call for Appointment
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <Link 
                to="/services" 
                className="inline-flex justify-center items-center px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-brand-teal transition-all"
              >
                View Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro / Mission Summary */}
      <section className="py-20 bg-brand-offwhite">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img 
                src="https://picsum.photos/seed/dentist/800/600" 
                alt="Compassionate Care" 
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-brand-teal font-display font-bold text-lg uppercase tracking-wider">About Us</h2>
              <h3 className="text-4xl font-display font-bold text-brand-dark">Dignity Through Dental Health</h3>
              <p className="text-brand-muted text-lg leading-relaxed">
                Project Dentists Care is dedicated to restoring oral health and confidence. Our modern 1,000 sq. ft. clinic offers a safe, welcoming environment conveniently located in Fort Myers, just one block from the bus stop.
              </p>
              <ul className="space-y-3">
                {[
                  "Serving those under 200% of poverty level",
                  "Supported by United Way & Lee County Services",
                  "Free parking & accessible location"
                ].map((item, i) => (
                  <li key={i} className="flex items-center text-brand-dark font-medium">
                    <CheckCircle className="w-5 h-5 text-brand-success mr-3" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-block pt-4 font-bold text-brand-teal hover:text-teal-700 underline decoration-2 underline-offset-4">
                Learn more about our mission
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-brand-dark mb-4">Our Core Services</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">
              Focused on immediate health, function, and pain relief.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="bg-brand-offwhite p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-brand-teal/10 rounded-lg flex items-center justify-center mb-6">
                  <Star className="w-6 h-6 text-brand-teal" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-brand-muted mb-4">{service.summary}</p>
                <Link to="/services" className="text-brand-coral font-bold text-sm hover:underline">
                  Learn more &rarr;
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/services" className="inline-block px-8 py-3 bg-brand-teal text-white font-bold rounded-lg hover:bg-teal-700 transition-colors shadow-md">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Partners / Support */}
      <section className="py-16 bg-brand-teal/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-brand-muted mb-8">Supported By Our Community Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Text placeholders for logos as per instruction to minimize external assets not found */}
             <div className="text-xl font-display font-bold text-brand-dark">United Way</div>
             <div className="text-xl font-display font-bold text-brand-dark">Lee County Human Services</div>
             <div className="text-xl font-display font-bold text-brand-dark">Volunteer Center</div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;