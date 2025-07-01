// HaatiHome.jsx
import React from 'react';
import bg from '../images/bg.jpg'
import bg2 from '../images/bg2.jpg'
import ProductCategories from './ProductCategories';
import ProductGrid from './ProductCard';
import PartnersSection from './PartnersSection';
import MoonPhases from './MoonPhases';
import TestimonialCards from './TestimonialCards';
import InstagramGrid from './InstagramGrid';
import Footer from './Footer';


export default function HaatiHome() {
  return (
    <div className="bg-white text-gray-700 font-['Inter']">
      <main className="max-w-7xl mx-auto  flex flex-col md:flex-row justify-center mt-24 items-center md:items-start gap-12 md:gap-24 pb-20">
        {/* Image */}
        <div className="flex-shrink-0 max-w-md md:max-w-lg">
          <img
            src={bg}
            alt="Profile close-up"
            className="w-[636px] h-[461px] rounded-sm object-cover shadow-md"
          />
        </div>

        {/* Text Content */}
        <div className="max-w-md md:max-w-sm text-center md:text-left mt-16">
          <h1 className="text-red-900 font-extrabold text-3xl md:text-4xl leading-snug mb-4">
            Crafted by Hand.
            <br />
            Grounded by Nature.
          </h1>
          <p className="text-gray-500 text-base leading-relaxed mb-8">
            Haati is a new kind of marketplace, one that values people, process, and planet. We work with materials gifted by the earth - seashells, copper, silver, and mother of pearl to create timeless, low-impact designs.
          </p>
          <button className="bg-red-900 text-white font-semibold px-6 py-3 rounded-lg hover:bg-red-800 transition">
            SHOP NOW
          </button>
        </div>



       
      </main>

        <div className="relative max-w-[1400px] mx-auto">
      {/* Background Image */}
      <img
        src={bg2}
        alt="Two people in white clothes on terracotta tiles"
        className="w-full h-96 object-cover rounded-sm"
      />

      {/* Heading */}
      <div className="absolute top-1/4 right-6 md:right-20 text-white font-['Inter'] font-bold text-2xl md:text-3xl leading-tight">
        Explore our Bestsellers
      </div>

      {/* Button */}
      <button
        type="button"
        className="absolute top-[45%] right-6 md:right-20 bg-[#B30000] text-white font-bold text-sm md:text-base px-6 md:px-8 py-3 md:py-4 rounded-lg hover:bg-[#8a0000] transition"
      >
        SHOP NOW
      </button>

      {/* Pagination Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-3">
        <span className="w-3 h-3 rounded-full bg-white opacity-100" />
        <span className="w-3 h-3 rounded-full bg-white opacity-50" />
        <span className="w-3 h-3 rounded-full bg-white opacity-50" />
      </div>
    </div>

    <section>
        <ProductCategories/>
    </section>
    <section>
        <ProductGrid/>
    </section>
    <section>
        <PartnersSection/>
    </section>
     <section>
        <MoonPhases/>
    </section>
    <section>
        <TestimonialCards/>
    </section>
     <section>
        <InstagramGrid/>
    </section>
     <section>
        <Footer/>
    </section>


    </div>
  );
}
