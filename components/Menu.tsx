import React, { useState } from 'react';
import { MENU_ITEMS } from '../constants';
import { MenuCategory, MenuItem } from '../types';

export const Menu: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>(MenuCategory.ALL);

  const categories = Object.values(MenuCategory);
  const filteredItems = activeCategory === MenuCategory.ALL 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="font-sans text-xs tracking-[0.2em] text-coffee-medium uppercase block mb-3">Our Selection</span>
          <h2 className="font-serif text-4xl md:text-5xl text-coffee-dark">Menu</h2>
          <p className="font-sans text-coffee-medium mt-4 max-w-lg mx-auto text-sm leading-loose">
            バリスタが心を込めて淹れるコーヒーと、<br/>素材の味を生かした自家製フードをお楽しみください。
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-sm tracking-wider font-sans transition-all duration-300 border-b ${
                activeCategory === cat 
                  ? 'border-coffee-dark text-coffee-dark font-medium' 
                  : 'border-transparent text-coffee-medium hover:text-coffee-dark'
              }`}
            >
              {cat === 'ALL' ? 'ALL' : cat.charAt(0) + cat.slice(1).toLowerCase()}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {filteredItems.map((item: MenuItem) => (
            <div key={item.id} className="group cursor-default relative">
              {item.isRecommended && (
                <div className="absolute top-2 right-2 z-10 bg-coffee-dark text-white text-[10px] uppercase tracking-widest px-3 py-1 font-serif shadow-md">
                  Recommended
                </div>
              )}
              <div className="overflow-hidden mb-6 rounded-sm aspect-square bg-gray-100 relative">
                <img 
                  src={item.imageUrl} 
                  alt={item.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
              </div>
              <div className="text-center">
                <h3 className="font-serif text-xl text-coffee-dark mb-1 flex items-center justify-center gap-2">
                  {item.name}
                </h3>
                <p className="font-sans text-xs text-coffee-medium tracking-wide mb-3 uppercase">{item.nameEn}</p>
                <p className="font-sans text-sm text-gray-500 mb-3 line-clamp-2 leading-relaxed px-2">
                  {item.description}
                </p>
                <span className="font-serif text-lg text-coffee-dark border-t border-coffee-light pt-2 inline-block px-4">
                  ¥{item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};