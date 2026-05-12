import React from 'react';
import { Leaf, Flame, Truck, Award } from 'lucide-react';
import './Features.css';

const features = [
  {
    id: 1,
    icon: <Leaf size={40} className="text-orange" />,
    title: 'Fresh Ingredients',
    description: 'We source only the highest quality, fresh local chicken and spices every single day.'
  },
  {
    id: 2,
    icon: <Flame size={40} className="text-orange" />,
    title: 'Charcoal Grilled',
    description: 'Authentic preparation over hot embers for that unforgettable, premium smoky flavor.'
  },
  {
    id: 3,
    icon: <Truck size={40} className="text-orange" />,
    title: 'Fast Delivery',
    description: 'Hot and fresh directly to your door. We ensure your food arrives in perfect condition.'
  },
  {
    id: 4,
    icon: <Award size={40} className="text-orange" />,
    title: 'Premium Quality',
    description: 'A luxurious street-food experience combining traditional recipes with modern standards.'
  }
];

const Features: React.FC = () => {
  return (
    <section id="features" className="features section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Why Choose Farouji?</h2>
          <p className="section-subtitle">Experience the difference of true fire-grilled perfection</p>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card glass-card text-center">
              <div className="feature-icon">
                {feature.icon}
                <div className="icon-glow"></div>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
