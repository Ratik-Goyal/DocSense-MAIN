import { useState } from 'react';

export default function PlanCard({ name, price, billing, features, color }) {
  const baseStyle = {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    background: 'rgba(0, 0, 0, 0.6)',
    backdropFilter: 'blur(10px)',
    WebkitBackdropFilter: 'blur(10px)',
    borderRadius: 15,
    boxShadow: '0 0 15px rgba(0, 255, 255, 0.3)',
    padding: 20,
    maxWidth: 320,
    minHeight: 500,
    color: color || 'white',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    transition: 'transform 0.3s ease, width 0.3s ease',
    cursor: 'pointer',
  };

  const scaleUpStyle = {
    transform: 'scale(1.05)',
    width: 310,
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
      <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{name}</h2>
      <p style={{ fontSize: '1.8rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
        ${price} / {billing === 'monthly' ? 'month' : 'year'}
      </p>
      <ul style={{ textAlign: 'left', paddingLeft: 20, fontSize: '0.85rem', lineHeight: 1.4 }}>
        {features.map((feature, index) => (
          <li key={index} style={{ marginBottom: '0.4rem' }}>{feature}</li>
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