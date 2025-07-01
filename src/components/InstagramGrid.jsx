import React from "react";
import Girl from '../images/Girl.png'

const images = Array(6).fill(
 Girl
);

const icons = [
  {
    alt: "SUSTAINABLE",
    src: "https://storage.googleapis.com/a1aa/image/82c5e9d2-874d-46cb-1079-60c3cdba5109.jpg",
  },
  {
    alt: "FAIR TRADE",
    src: "https://storage.googleapis.com/a1aa/image/0c637aa6-af10-4310-0aeb-d32afcaa3c67.jpg",
  },
  {
    alt: "WOMEN LED",
    src: "https://storage.googleapis.com/a1aa/image/bb9ed520-14f9-4eea-380a-576c64f0ece7.jpg",
  },
  {
    alt: "CRAFTED WITH LOVE",
    src: "https://storage.googleapis.com/a1aa/image/d10532e8-254d-406e-6b03-ee91416605d5.jpg",
  },
  {
    alt: "COMMUNITY DRIVEN",
    src: "https://storage.googleapis.com/a1aa/image/6eb19370-3f0d-4dac-2223-679835392549.jpg",
  },
];

const InstagramGrid = () => {
  return (
    <div className="bg-white font-sans max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex justify-center items-center gap-2 mb-8">
        <i className="fab fa-instagram text-red-600 text-xl"></i>
        <span
          className="text-[#264B40] font-semibold text-xl"
          style={{ fontFamily: "Inter, sans-serif" }}
        >
          @Instagram
        </span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
        {images.map((src, index) => (
          <img
            key={index}
            src={src}
            alt="Instagram post"
            className="rounded-xl border object-cover border-white shadow-sm w-full h-[300px]"
          />
        ))}
      </div>

      {/* Icon Row */}
      <div className="flex justify-center items-center gap-16 flex-wrap">
        {icons.map((icon, index) => (
          <img
            key={index}
            src={icon.src}
            alt={icon.alt}
            className="w-12 h-12"
          />
        ))}
      </div>
    </div>
  );
};

export default InstagramGrid;
