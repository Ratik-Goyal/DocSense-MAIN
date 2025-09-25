import React from 'react';

type ToggleProps = {
  billing: 'monthly' | 'annual';
  setBilling: React.Dispatch<React.SetStateAction<'monthly' | 'annual'>>;
};

export default function Toggle({ billing, setBilling }: ToggleProps) {
  return (
    <div style={{ margin: '20px 0', textAlign: 'center' }}>
      <button
        onClick={() => setBilling('monthly')}
        style={{
          padding: '10px 20px',
          marginRight: 10,
          backgroundColor: billing === 'monthly' ? '#007bff' : '#555555', // Explicit dark gray
          color: 'white',
          border: 'none',
          borderRadius: 5,
          cursor: 'pointer',
          transition: 'background-color 0.3s ease',
        }}
      >
        Monthly
      </button>
      <button
        onClick={() => setBilling('annual')}
        style={{
          padding: '10px 20px',
          backgroundColor: billing === 'annual' ? '#007bff' : '#555555', // Explicit dark gray
          color: 'white',
          border: 'none',
          borderRadius: 5,
          cursor: 'pointer',
          transition: 'background-color 0.3s ease',
        }}
      >
        Annual
      </button>
    </div>
  );
}
