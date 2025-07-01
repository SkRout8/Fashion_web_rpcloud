import React from 'react';
import bg1 from '../images/bg1.jpg'
import bg2 from '../images/moon.png'

const phases = [
  {
    id: 1,
    title: 'Phases of the moon',
    description:
      'Embrace the Lunar Cycle – Discover jewellery inspired by the mystical phases of the Moon. Shine through every phase',
    link: 'Explore now',
    image:
      bg1,
  },
  {
    id: 2,
    title: 'Phases of the moon',
    description:
      'Embrace the Lunar Cycle – Discover jewellery inspired by the mystical phases of the Moon. Shine through every phase',
    link: 'Read now',
    image:
    bg2,
  },
];

export default function MoonPhases() {
  return (
    <main className="bg-white p-8 max-w-[1440px] mx-auto flex flex-col md:flex-row gap-8">
      {phases.map((phase) => (
        <section
          key={phase.id}
          className="relative w-full md:w-1/2 rounded-sm overflow-hidden"
        >
          <img
            src={phase.image}
            alt={phase.title}
            className="w-full h-[500px] object-cover"
          />
          <div className="absolute bottom-8 left-8 right-8 text-white max-w-[90%] md:max-w-[80%]">
            <h2 className="text-2xl font-bold leading-tight mb-2">
              {phase.title}
            </h2>
            <div className="flex items-center mb-4">
              <span className="w-2 h-2 rounded-full bg-white inline-block mr-2"></span>
              <hr className="flex-grow border-t border-white" />
              <span className="w-2 h-2 rounded-full bg-white inline-block ml-2"></span>
            </div>
            <p className="text-base leading-relaxed mb-6">{phase.description}</p>
            <a
              href="#"
              className="text-white underline text-base font-normal"
            >
              {phase.link}
            </a>
          </div>
        </section>
      ))}
    </main>
  );
}
