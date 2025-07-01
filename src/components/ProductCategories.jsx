import React from 'react';

const productTypes = [
    { label: 'Bags', icon: 'fa-handbag' },
    { label: 'Baskets', icon: 'fa-shopping-basket' },
    { label: 'Jewellery', icon: 'fa-gem' },
    { label: 'Stationary', icon: 'fa-book' },
];

const materialTypes = [
    { label: 'Brass', icon: 'fa-flask' },
    { label: 'Copper', icon: 'fa-atom' },
    { label: 'Plant Based', icon: 'fa-seedling' },
    { label: 'Seashells', icon: 'fa-water' },
    { label: 'Silver', icon: 'fa-coins' },
];

export default function ProductCategories() {
    return (
        <div className="bg-white text-gray-500 font-sans max-w-7xl mx-auto px-6 py-10 text-center">
            {/* Title */}
            <h1 className="text-[28px] text-start font-semibold text-[#a70e0e] mb-6 select-none">
                Product Categories
            </h1>

            {/* Product Types */}
            <section className="mb-16">
                <p className="text-lg text-start mb-8 select-none">Explore product types</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-10 gap-y-10 max-w-5xl mx-auto mt-16">
                    {productTypes.map((item, index) => (
                        <div key={index} className="flex flex-col items-center space-y-3">
                            <div className="w-32 h-32 bg-white rounded-xl shadow-md flex items-center justify-center text-[#a70e0e] text-4xl">
                                <i className={`fas ${item.icon === 'fa-handbag' ? 'fa-shopping-bag' : item.icon}`} />
                            </div>
                            <span className="text-base select-none">{item.label}</span>
                        </div>
                    ))}
                    <div className="col-span-full">
                        <a href="#" className="text-[#a70e0e] underline text-base select-none">
                            View more
                        </a>
                    </div>
                </div>
            </section>

            {/* Material Types */}
            <section>
                <p className="text-lg mb-8 text-start select-none">Explore material types</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-10 gap-y-10 max-w-5xl mx-auto">
                    {materialTypes.map((item, index) => (
                        <div key={index} className="flex flex-col items-center space-y-3 mt-5">
                            <div className="w-32 h-32 bg-white rounded-xl shadow-md flex items-center justify-center text-[#a70e0e] text-4xl">
                                <i className={`fas ${item.icon}`} />
                            </div>
                            <span className="text-base select-none">{item.label}</span>
                        </div>
                    ))}
                    <div className="col-span-full">
                        <a href="#" className="text-[#a70e0e] underline text-base select-none">
                            View more
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
