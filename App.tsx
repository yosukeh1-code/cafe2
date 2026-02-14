import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Concept } from './components/Concept';
import { Menu } from './components/Menu';
import { Gallery } from './components/Gallery';
import { Reservation } from './components/Reservation';
import { AIBarista } from './components/AIBarista';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream text-coffee-dark font-sans selection:bg-coffee-dark selection:text-white">
      <Header />
      <main>
        <Hero />
        <Concept />
        <Menu />
        <Gallery />
        <Reservation />
      </main>
      <Footer />
      <AIBarista />
    </div>
  );
}

export default App;