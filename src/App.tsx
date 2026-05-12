import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Features from './components/Features';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Effects from './components/Effects';

function App() {
  return (
    <>
      <div className="bg-texture"></div>
      <Effects />
      
      <Navbar />
      <main>
        <Hero />
        <Menu />
        <Features />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
