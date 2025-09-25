import React from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header style={{ backgroundColor: '#007bff', padding: '10px 20px' }}>
      <nav style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <Link to="/settings" style={{ textDecoration: 'none' }}>
          <button style={{ padding: '8px 16px', borderRadius: 4, border: 'none', cursor: 'pointer' }}>
            Settings
          </button>
        </Link>
      </nav>
    </header>
  );
}

