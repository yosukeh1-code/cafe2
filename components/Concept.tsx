import React from 'react';

export const Concept: React.FC = () => {
  return (
    <section id="concept" className="py-24 md:py-32 bg-cream">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-16 md:gap-24">
          
          <div className="w-full md:w-1/2 relative">
            <div className="relative z-10 overflow-hidden rounded-sm shadow-xl aspect-[4/5]">
              <img 
                src="https://picsum.photos/id/20/800/1000" 
                alt="Barista pouring coffee" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-coffee-light/30 z-0 rounded-full blur-3xl"></div>
            <div className="absolute -top-8 -left-8 w-64 h-64 bg-amber-100/30 z-0 rounded-full blur-3xl"></div>
          </div>

          <div className="w-full md:w-1/2 text-center md:text-left">
            <h2 className="font-serif text-4xl md:text-5xl text-coffee-dark mb-8 leading-snug">
              こだわりの一杯と<br />
              心地よい空間
            </h2>
            <div className="space-y-6 text-coffee-medium font-sans leading-loose">
              <p>
                Komorebi Caféは、都会の真ん中にありながら、まるで森の中にいるような安らぎを感じられる場所です。
              </p>
              <p>
                世界中から厳選した豆を自家焙煎し、一杯一杯丁寧にドリップしています。
                素材の味を大切にした自家製スイーツやフードもご用意しております。
              </p>
              <p>
                読書に耽るもよし、大切な人と語らうもよし。
                思い思いの時間を、香り高いコーヒーと共にお楽しみください。
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};