import React from 'react';
import { ShoppingCart } from 'lucide-react';
import './Menu.css';

const menuItems = [
  {
    id: 1,
    title: 'Grilled Whole Chicken',
    description: 'Perfectly marinated whole chicken, charcoal grilled to perfection.',
    price: '90 MAD',
    image: '/images/grilled_whole_chicken_1778591758908.png'
  },
  {
    id: 2,
    title: 'Half Chicken Plate',
    description: 'Juicy half chicken served with signature smoky BBQ sauce.',
    price: '50 MAD',
    image: '/images/half_chicken_plate_1778591773686.png'
  },
  {
    id: 3,
    title: 'Chicken Wings BBQ',
    description: 'Spicy, smoky, and irresistible charcoal grilled wings.',
    price: '40 MAD',
    image: '/images/chicken_wings_bbq_1778591787469.png'
  },
  {
    id: 4,
    title: 'Family BBQ Combo',
    description: 'The ultimate feast: Whole chicken, wings, and classic sides.',
    price: '150 MAD',
    image: '/images/family_bbq_combo_1778591800066.png'
  },
  {
    id: 5,
    title: 'Fries + Chicken Combo',
    description: 'A quick, delicious meal with BBQ chicken and golden fries.',
    price: '65 MAD',
    image: '/images/fries_chicken_combo_1778591819231.png'
  },
  {
    id: 6,
    title: 'Ice Cold Drinks',
    description: 'Refreshing cold beverages to cool down the BBQ heat.',
    price: '10 MAD',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800&auto=format&fit=crop'
  }
];

const Menu: React.FC = () => {
  return (
    <section id="menu" className="menu section-padding">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Our Premium Menu</h2>
          <p className="section-subtitle">Discover the authentic taste of charcoal grilled BBQ</p>
        </div>

        <div className="menu-grid">
          {menuItems.map((item) => (
            <div key={item.id} className="menu-card glass-card">
              <div className="menu-card-image">
                <img src={item.image} alt={item.title} />
              </div>
              <div className="menu-card-content">
                <div className="menu-card-header">
                  <h3 className="menu-card-title">{item.title}</h3>
                  <span className="menu-card-price text-yellow">{item.price}</span>
                </div>
                <p className="menu-card-desc">{item.description}</p>
                <button className="btn btn-primary add-to-cart">
                  <ShoppingCart size={18} /> Add to Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;
