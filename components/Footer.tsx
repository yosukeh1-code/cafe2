import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer id="access" className="bg-coffee-dark text-white py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          
          <div className="space-y-4">
            <h2 className="font-serif text-3xl tracking-wider">Komorebi Café</h2>
            <address className="font-sans not-italic text-coffee-light text-sm leading-loose">
              〒150-0001<br />
              東京都渋谷区神宮前 1-2-3<br />
              Forest Building 1F
            </address>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-4 font-sans text-sm text-coffee-light">
            <div>
              <h4 className="text-white font-serif mb-2 tracking-wide">Hours</h4>
              <p>Mon - Fri: 8:00 - 20:00</p>
              <p>Sat - Sun: 9:00 - 21:00</p>
            </div>
            <div>
              <h4 className="text-white font-serif mb-2 tracking-wide">Contact</h4>
              <p>03-1234-5678</p>
              <p>hello@komorebi-cafe.jp</p>
            </div>
          </div>

          <div className="flex space-x-6">
            {['Instagram', 'Twitter', 'Facebook'].map(social => (
              <a 
                key={social} 
                href="#" 
                className="text-coffee-light hover:text-white transition-colors text-xs tracking-widest uppercase border-b border-transparent hover:border-white pb-1"
              >
                {social}
              </a>
            ))}
          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-xs text-white/40 font-sans">
          &copy; {new Date().getFullYear()} Komorebi Café. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};