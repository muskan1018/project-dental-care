import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <div className="bg-brand-offwhite py-12 mb-12 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-dark mb-6">
              Restoring Smiles, <br/><span className="text-brand-teal">Restoring Dignity.</span>
            </h1>
            <p className="text-xl text-brand-muted leading-relaxed">
              We believe that everyone deserves freedom from dental pain and the confidence to smile, regardless of their financial situation.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-4 text-brand-dark">Our Mission</h2>
              <p className="text-brand-muted leading-relaxed">
                Project Dentists Care exists to provide basic, essential dental services to residents of Lee County living at or below 200% of the federal poverty level. We bridge the gap for neighbors who have nowhere else to turn for relief from pain and infection.
              </p>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-4 text-brand-dark">Our Facility</h2>
              <p className="text-brand-muted leading-relaxed mb-4">
                Located conveniently on McGregor Boulevard, our modern 1,000 sq ft clinic is designed to be efficient and welcoming.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-brand-dark">
                  <CheckCircle className="w-5 h-5 text-brand-teal mr-3" />
                  Free patient parking available
                </li>
                <li className="flex items-center text-brand-dark">
                  <CheckCircle className="w-5 h-5 text-brand-teal mr-3" />
                  Located one block from the bus stop
                </li>
                <li className="flex items-center text-brand-dark">
                  <CheckCircle className="w-5 h-5 text-brand-teal mr-3" />
                  Modern treatment rooms
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-4 text-brand-dark">Community Support</h2>
              <p className="text-brand-muted leading-relaxed">
                We are proud to be supported by United Way and Lee County Human and Veteran Services. Their partnership allows us to keep our costs low and our quality of care high.
              </p>
            </div>
          </div>

          <div className="space-y-8">
             <div className="rounded-2xl overflow-hidden shadow-xl h-64 md:h-80">
                <img 
                  src="https://picsum.photos/id/1015/800/600" 
                  alt="Lee County Scenery" 
                  className="w-full h-full object-cover"
                />
             </div>
             <div className="bg-brand-teal/5 p-8 rounded-2xl border border-brand-teal/10">
               <h3 className="font-bold text-xl mb-3 text-brand-teal">Eligibility</h3>
               <p className="text-sm text-brand-muted mb-4">
                 Our services are specifically reserved for low-income residents.
               </p>
               <ul className="space-y-3 text-sm font-medium text-brand-dark">
                 <li className="flex justify-between border-b border-gray-200 pb-2">
                   <span>Income Requirement</span>
                   <span>&le; 200% Poverty Level</span>
                 </li>
                 <li className="flex justify-between border-b border-gray-200 pb-2">
                   <span>Residency</span>
                   <span>Lee County, FL</span>
                 </li>
                 <li className="flex justify-between pt-2">
                   <span>Verification</span>
                   <span>Proof of income required</span>
                 </li>
               </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;