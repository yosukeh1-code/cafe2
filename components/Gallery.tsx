import React from 'react';
import { GALLERY_IMAGES } from '../constants';

export const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-24 bg-cream">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-sans text-xs tracking-[0.2em] text-coffee-medium uppercase block mb-3">Atmosphere</span>
          <h2 className="font-serif text-4xl md:text-5xl text-coffee-dark">Gallery</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {GALLERY_IMAGES.map((src, index) => (
            <div 
              key={index} 
              className={`relative overflow-hidden group rounded-sm shadow-md ${
                index % 3 === 1 ? 'md:row-span-2 h-full' : 'h-64 md:h-80'
              }`}
            >
              <img 
                src={src} 
                alt={`Gallery ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-coffee-dark/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};