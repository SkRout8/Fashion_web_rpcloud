import React from 'react';
import bg4 from '../images/bg4.jpg';
import bg2 from '../images/bg1.jpg';
import bg3 from '../images/bg3.jpg';

const products = [
   {
    id: 1,
    image: bg3,
    name: 'Product Name',
    category: 'Jewellery',
    price: '₹399',
    artisan: 'Aarti Kumari',
  },
  {
    id: 2,
    image: bg2,
    name: 'Product Name',
    category: 'Jewellery',
    price: '₹399',
    artisan: 'Aarti Kumari',
  },
  {
    id: 3,
    image: bg4,
    name: 'Product Name',
    category: 'Jewellery',
    price: '₹399',
    artisan: 'Aarti Kumari',
  },
  {
    id: 4,
    image: bg3,
    name: 'Product Name',
    category: 'Jewellery',
    price: '₹399',
    artisan: 'Aarti Kumari',
  },
  {
    id: 5,
    image: bg4,
    name: 'Product Name',
    category: 'Jewellery',
    price: '₹399',
    artisan: 'Aarti Kumari',
  },
  {
    id: 6,
    image: bg2,
    name: 'Product Name',
    category: 'Jewellery',
    price: '₹399',
    artisan: 'Aarti Kumari',
  },
  {
    id: 7,
    image: bg4,
    name: 'Product Name',
    category: 'Jewellery',
    price: '₹399',
    artisan: 'Aarti Kumari',
  },
  {
    id: 8,
    image: bg2,
    name: 'Product Name',
    category: 'Jewellery',
    price: '₹399',
    artisan: 'Aarti Kumari',
  },
  {
    id: 9,
    image: bg3,
    name: 'Product Name',
    category: 'Jewellery',
    price: '₹399',
    artisan: 'Aarti Kumari',
  },
];

export default function ProductGrid() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-wrap justify-center gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden relative w-72"
          >
            <div className="relative">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-t-xl"
              />
              <div className="absolute top-2 right-2 bg-white rounded-full p-2 shadow">
                <i className="far fa-heart text-red-600 text-sm"></i>
              </div>
              <div className="absolute bottom-2 left-2 bg-white/80 rounded-full px-2 py-1 flex items-center text-xs text-gray-800 font-medium">
                <i className="fas fa-hand-sparkles text-red-700 mr-1" />
                {product.artisan}
              </div>
            </div>
            <div className="px-4 py-3 text-left">
              <div className="text-sm text-gray-500">{product.category}</div>
              <div className="font-medium text-gray-800 text-sm">{product.name}</div>
              <div className="text-sm mt-1">{product.price}</div>
              <button className="mt-3 w-full flex items-center justify-center bg-[#B30000] hover:bg-[#8a0000] text-white text-xs font-semibold py-2 rounded-md transition">
                <i className="fas fa-shopping-bag mr-2 text-sm" />
                ADD TO BAG
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className=" text-center mt-6">
                        <a href="#" className="text-[#a70e0e] underline text-center text-base select-none">
                            View more
                        </a>
                    </div>
    </div>
  );
}
