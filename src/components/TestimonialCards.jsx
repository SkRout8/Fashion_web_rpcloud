import React from 'react';
import cg from '../images/cg.jpg'

const testimonials = Array(4).fill({
  name: 'Khushaal',
  text: 'The collection is great. I ordered Diya hampers for gifting purposes and all my guests loved it. Haati is now my go-to gifting brand',
  for: 'for diyaas',
  image:
    cg,
});

export default function TestimonialCards() {
  return (
    <div className="bg-white py-12 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10 justify-center items-center">
        {testimonials.map((item, index) => (
          <div
            key={index}
            className="bg-white border border-gray-200 rounded-2xl p-5 max-w-xl w-full mx-auto shadow-md hover:bg-pink-400 hover:text-black transition duration-300"
          >
            <div className="flex items-center gap-4 mb-3">
              <img
                src={item.image}
                alt={item.name}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div>
                <p className="font-semibold text-gray-700 text-lg">{item.name}</p>
                <p className="italic text-sm text-gray-500 flex items-center gap-2">
                  <span className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="far fa-star text-pink-400"></i>
                    ))}
                  </span>
                  <span>{item.for}</span>
                </p>
              </div>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              <span className="text-pink-300 text-3xl font-extrabold mr-1 select-none">“</span>
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
