import React, { useEffect, useState } from 'react';
import './Effects.css';

const Effects: React.FC = () => {
  const [embers, setEmbers] = useState<Array<{ id: number; left: string; delay: string; duration: string; size: string }>>([]);

  useEffect(() => {
    // Generate random embers
    const newEmbers = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      duration: `${Math.random() * 4 + 4}s`,
      size: `${Math.random() * 4 + 2}px`,
    }));
    setEmbers(newEmbers);
  }, []);

  return (
    <div className="effects-container">
      <div className="smoke-overlay"></div>
      {embers.map((ember) => (
        <div
          key={ember.id}
          className="ember"
          style={{
            left: ember.left,
            animationDelay: ember.delay,
            animationDuration: ember.duration,
            width: ember.size,
            height: ember.size,
          }}
        ></div>
      ))}
    </div>
  );
};

export default Effects;
