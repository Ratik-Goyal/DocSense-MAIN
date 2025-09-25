import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function MainNavbar() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: "/launch", label: "Home" },
    { path: "/chat", label: "Chat" },
    { path: "/about", label: "About" },
    { path: "/faq", label: "FAQ" },
    { path: "/plans", label: "Plans" },
    { path: "/settings", label: "Settings" },
    { path: "/profile", label: "Profile" }
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: 'rgba(15,23,42,0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(255,255,255,0.1)',
      padding: '1rem 2rem'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <Link to="/launch" style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: 'white',
          textDecoration: 'none'
        }}>
          DocSense
        </Link>

        <div style={{
          display: 'flex',
          gap: '2rem',
          alignItems: 'center'
        }}>
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                color: location.pathname === item.path ? '#60a5fa' : 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                padding: '0.75rem 1.25rem',
                borderRadius: '12px',
                background: location.pathname === item.path ? 'rgba(96,165,250,0.15)' : 'transparent',
                border: location.pathname === item.path ? '1px solid rgba(96,165,250,0.3)' : '1px solid transparent',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                if (location.pathname !== item.path) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }
              }}
              onMouseLeave={(e) => {
                if (location.pathname !== item.path) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                }
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}