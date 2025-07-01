import React from 'react';
import { motion } from 'framer-motion';
import lg1 from '../images/logo2.png';
import lg2 from '../images/logo3.png';
import lg3 from '../images/logo6.jpg';
import lg4 from '../images/logo4.png';
import lg5 from '../images/logo1.png';
import lg6 from '../images/logo5.png';

const partners = [
  { name: 'Youth for India', src: lg1 },
  { name: 'SIDBI', src: lg2 },
  { name: 'Saathi Ventures', src: lg3 },
  { name: 'SBI', src: lg4 },
  { name: '#StartupIndia', src: lg5 },
  { name: 'BeVisioneers', src: lg6 },
];

export default function PartnersSection() {
  // Double the list for seamless looping
  const repeatedPartners = [...partners, ...partners];

  return (
    <div className="bg-white py-10 px-4 md:px-10 overflow-hidden">
      <h2 className="text-2xl font-bold text-red-700 mb-8 text-start">
        Our Partners
      </h2>

      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex gap-12 animate-scroll whitespace-nowrap"
          initial={{ x: 0 }}
          animate={{ x: '-50%' }}
          transition={{
            ease: 'linear',
            duration: 30,
            repeat: Infinity,
          }}
        >
          {repeatedPartners.map((partner, index) => (
            <div
              key={index}
              className="w-40 h-20 flex items-center justify-center flex-shrink-0"
            >
              <img
                src={partner.src}
                alt={partner.name}
                className="object-contain w-full h-full"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
