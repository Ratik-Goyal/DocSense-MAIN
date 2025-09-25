import { useState, useEffect } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: CheckCircle,
    error: AlertCircle
  };

  const colors = {
    success: '#10b981',
    error: '#ef4444'
  };

  const Icon = icons[type];

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 9999,
      transform: isVisible ? 'translateX(0)' : 'translateX(100%)',
      transition: 'transform 0.3s ease',
      background: 'rgba(15,23,42,0.95)',
      backdropFilter: 'blur(10px)',
      border: `1px solid ${colors[type]}`,
      borderRadius: '12px',
      padding: '1rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      minWidth: '300px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.3)'
    }}>
      <Icon size={20} color={colors[type]} />
      <span style={{ color: 'white', fontSize: '0.9rem', flex: 1 }}>{message}</span>
      <button
        onClick={() => {
          setIsVisible(false);
          setTimeout(onClose, 300);
        }}
        style={{
          background: 'none',
          border: 'none',
          color: 'rgba(255,255,255,0.6)',
          cursor: 'pointer',
          padding: '0.25rem'
        }}
      >
        <X size={16} />
      </button>
    </div>
  );
}