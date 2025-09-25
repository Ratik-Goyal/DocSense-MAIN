import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', marginTop: '20vh' }}>
      <h1>Upgrade your DocChat</h1>  {/* Or your chosen interactive title */}
      <button
        onClick={() => navigate('/plans')}
        style={{
          padding: '15px 30px',
          fontSize: '1.2rem',
          borderRadius: '8px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          cursor: 'pointer',
          marginTop: '20px',
        }}
      >
        Upgrade
      </button>
    </div>
  );
}
