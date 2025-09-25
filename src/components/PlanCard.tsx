import React, { useState } from 'react';

interface PlanCardProps {
  name: string;
  price: number;
  billing: 'monthly' | 'annual';
  features: string[];
  color: string;
}

export default function PlanCard({ name, price, billing, features, color }: PlanCardProps) {
  const baseStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    background: 'rgba(0, 0, 0, 0.6)',                 // Dark translucent background
    backdropFilter: 'blur(10px)',                      // Frosted glass blur effect
    WebkitBackdropFilter: 'blur(10px)',                // Safari support
    borderRadius: 15,
    boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)',     // Subtle glowing border
    padding: 20,
    maxWidth: 280,
    minHeight: 420,  // Equal height for all cards
  color: color || 'white',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    transition: 'transform 0.3s ease, width 0.3s ease',
    cursor: 'pointer',
  };

  const scaleUpStyle: React.CSSProperties = {
    transform: 'scale(1.05)',
    width: 310, // Slightly bigger width on annual billing
  };

  const [isHovered, setIsHovered] = useState(false);

  const combinedStyle = {
    ...baseStyle,
    ...(billing === 'annual' ? scaleUpStyle : {}),
    ...(isHovered ? { transform: 'scale(1.1)' } : {}),
  };

  return (
    <div
      style={combinedStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <h2>{name}</h2>
      <p style={{ fontSize: 24, fontWeight: 'bold' }}>
        ${price} / {billing === 'monthly' ? 'month' : 'year'}
      </p>
      <ul style={{ textAlign: 'left', paddingLeft: 20 }}>
        {features.map((feature: string, index: number) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
      <button
  style={{
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    padding: '10px',
    borderRadius: 5,
    width: '100%',
    cursor: 'pointer',
    marginTop: 'auto',
  }}
>
  Unlock Features
</button>
    </div>
  );
}
