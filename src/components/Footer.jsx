import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{
      marginTop: '4rem',
      padding: '4rem 2rem 2rem',
      background: 'rgba(255,255,255,0.05)',
      backdropFilter: 'blur(15px)',
      borderRadius: '30px 30px 0 0',
      border: '1px solid rgba(255,255,255,0.1)',
      borderBottom: 'none'
    }}>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '3rem',
        marginBottom: '3rem'
      }}>

        <div>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1.5rem'
          }}>
            <span style={{
              fontSize: '2rem',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: '"Poppins", sans-serif'
            }}>
              DocSense
            </span>
          </div>
          <p style={{
            color: 'rgba(255,255,255,0.7)',
            lineHeight: 1.6,
            fontSize: '0.95rem',
            marginBottom: '1.5rem'
          }}>
            Transform your documents into intelligent conversations with AI-powered insights.
          </p>
          <div style={{
            display: 'flex',
            gap: '1rem'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              <span style={{color: 'white', fontSize: '1.2rem'}}>📧</span>
            </div>
            <div style={{
              width: '40px',
              height: '40px',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              <span style={{color: 'white', fontSize: '1.2rem'}}>📞</span>
            </div>
          </div>
        </div>

        <div>
          <h4 style={{
            color: 'white',
            fontSize: '1.1rem',
            fontWeight: '600',
            marginBottom: '1.5rem'
          }}>Quick Links</h4>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            <Link to="/about" style={{
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = 'white'}
            onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
            >
              About Us
            </Link>
            <Link to="/faq" style={{
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = 'white'}
            onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
            >
              Support & FAQ
            </Link>
            <Link to="/profile" style={{
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = 'white'}
            onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
            >
              My Profile
            </Link>
          </div>
        </div>

        <div>
          <h4 style={{
            color: 'white',
            fontSize: '1.1rem',
            fontWeight: '600',
            marginBottom: '1.5rem'
          }}>Legal</h4>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            <Link to="/privacy" style={{
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = 'white'}
            onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
            >
              Privacy Policy
            </Link>
            <Link to="/terms" style={{
              color: 'rgba(255,255,255,0.7)',
              textDecoration: 'none',
              fontSize: '0.95rem',
              transition: 'color 0.3s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = 'white'}
            onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.7)'}
            >
              Terms of Service
            </Link>
          </div>
        </div>

        <div>
          <h4 style={{
            color: 'white',
            fontSize: '1.1rem',
            fontWeight: '600',
            marginBottom: '1.5rem'
          }}>Contact</h4>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem'
          }}>
            <div style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span>📧</span>
              support@DocSense.ai
            </div>
            <div style={{
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.95rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <span>📞</span>
              +91 98765 43210
            </div>
          </div>
        </div>
      </div>

      <div style={{
        borderTop: '1px solid rgba(255,255,255,0.1)',
        paddingTop: '2rem',
        textAlign: 'center'
      }}>
        <p style={{
          color: 'rgba(255,255,255,0.6)',
          fontSize: '0.9rem',
          margin: 0
        }}>
          © 2024 DocSense. All rights reserved. Powered by AI.
        </p>
      </div>
    </footer>
  );
}