import React from 'react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/42/1920/1080" 
          alt="Cafe Interior" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 text-white max-w-4xl mx-auto">
        <p className="font-sans text-sm md:text-base tracking-[0.3em] mb-4 uppercase opacity-90 animate-fade-in-up">
          Moments of Serenity
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 leading-tight animate-fade-in-up delay-100">
          木漏れ日のような<br/>
          温かい時間を
        </h1>
        <p className="font-sans text-sm md:text-lg mb-10 opacity-90 max-w-lg mx-auto leading-relaxed animate-fade-in-up delay-200">
          日常の喧騒を忘れ、一杯のコーヒーと共に<br/>
          自分だけの特別なひとときをお過ごしください。
        </p>
        <div className="animate-fade-in-up delay-300">
          <Button variant="outline" className="border-white text-white hover:bg-white hover:text-coffee-dark">
            View Menu
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/70">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};