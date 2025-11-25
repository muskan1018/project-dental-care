import React from 'react';
import { STAFF } from '../constants';
import { motion } from 'framer-motion';

const Team: React.FC = () => {
  return (
    <div className="pt-24 pb-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-display font-bold text-brand-dark mb-4">Meet Our Team</h1>
          <p className="text-xl text-brand-muted max-w-2xl mx-auto">
            Our dedicated staff and volunteers work tirelessly to provide compassionate care to the Fort Myers community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {STAFF.map((member) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6 shadow-md aspect-[4/5]">
                <img 
                  src={member.imageUrl} 
                  alt={member.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-medium opacity-90 uppercase tracking-wider">{member.role}</p>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-brand-dark mb-2">{member.name}</h3>
              <p className="text-brand-muted leading-relaxed">{member.bio}</p>
            </motion.div>
          ))}

          {/* Volunteer Call to Action Card */}
          <div className="bg-brand-teal text-white rounded-2xl p-8 flex flex-col justify-center items-center text-center aspect-[4/5] shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Join Our Mission</h3>
            <p className="mb-8 opacity-90">
              We are always looking for volunteer dentists, hygienists, and assistants to help serve our neighbors.
            </p>
            <a 
              href="mailto:projectdentistscare@hotmail.com" 
              className="bg-white text-brand-teal px-6 py-3 rounded-full font-bold hover:bg-brand-offwhite transition-colors"
            >
              Become a Volunteer
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;