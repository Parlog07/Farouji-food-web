import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        <img src="/images/hero_bg_1778591742336.png" alt="Farouji BBQ Chicken" />
        <div className="hero-overlay"></div>
      </div>
      
      <div className="container hero-content">
        <div className="hero-logo-container animate-fade-in">
          <img src="/images/0012.png" alt="Farouji Logo" className="hero-logo-img" />
        </div>
        <h2 className="hero-subtitle animate-fade-in delay-100">
          دجاج مشوي على الفحم
        </h2>
        
        <div className="hero-marketing animate-fade-in delay-200">
          <p>Fresh charcoal grilled chicken every day</p>
          <p>Authentic smoky flavor and premium quality</p>
          <p>Fast delivery and unforgettable taste</p>
        </div>
        
        <div className="hero-actions animate-fade-in delay-300">
          <a href="#menu" className="btn btn-primary">View Menu</a>
          <a href="https://wa.me/212700786679" target="_blank" rel="noreferrer" className="btn btn-secondary">Order Now</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
