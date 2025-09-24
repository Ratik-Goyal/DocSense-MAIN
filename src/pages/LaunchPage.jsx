import { Link } from "react-router-dom";
import { FileText, MessageSquare, Zap, Star } from "lucide-react";
import FeatureCard from "../components/FeatureCard";
import Footer from "../components/Footer";

export default function LaunchPage() {
  return (
    <div style={{
      minHeight: '100vh',
      position: 'relative',
      fontFamily: '"Poppins", "Roboto", sans-serif'
    }}>

      <video 
        autoPlay 
        muted 
        loop 
        playsInline
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.85,
          zIndex: -1
        }}
      >
        <source src="/background.mp4" type="video/mp4" />
      </video>
      
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7, #dda0dd, #98d8c8)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 6s ease infinite',
        zIndex: -2
      }}></div>
      
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.45)',
        zIndex: 1
      }}></div>
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          25% { background-position: 100% 0%; }
          50% { background-position: 100% 50%; }
          75% { background-position: 0% 100%; }
        }
        .fade-in { animation: fadeInUp 0.8s ease-out; }
      `}</style>

      <div style={{
        position: 'absolute',
        top: '2rem',
        right: '2rem',
        zIndex: 1000,
        pointerEvents: 'none'
      }}>
        <Link
          to="/profile"
          style={{
            display: 'inline-block',
            padding: '0.75rem 1.5rem',
            background: 'rgba(255,255,255,0.15)',
            backdropFilter: 'blur(10px)',
            borderRadius: '25px',
            color: 'white',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '0.9rem',
            border: '1px solid rgba(255,255,255,0.2)',
            transition: 'all 0.3s ease',
            pointerEvents: 'auto'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.25)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.15)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
          }}
        >
          My Profile
        </Link>
      </div>

      <div style={{position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', padding: '0 2rem'}}>

        <section style={{padding: '6rem 0', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', minHeight: '90vh', justifyContent: 'center'}}>

          <div style={{
            marginBottom: '2rem', display: 'inline-flex', alignItems: 'center',
            padding: '0.8rem 2rem', 
            background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)', 
            borderRadius: '30px', color: 'white', fontWeight: '600', fontSize: '0.9rem',
            border: '1px solid rgba(255,255,255,0.2)', letterSpacing: '0.5px'
          }} className="fade-in">
            <Star style={{width: '1.2rem', height: '1.2rem', marginRight: '0.5rem'}} />
            AI-Powered Document Intelligence
          </div>

          <h1 style={{
            fontSize: '4rem', fontWeight: 700, marginBottom: '2rem', 
            lineHeight: 1.1, color: 'white', textAlign: 'center'
          }} className="fade-in">
            <div style={{
              marginBottom: '0.5rem', fontFamily: '"Poppins", sans-serif',
              letterSpacing: '2px', fontWeight: '600'
            }}>Chat With</div>
            <div style={{
              fontSize: '4.5rem', fontFamily: '"Poppins", sans-serif',
              letterSpacing: '3px', fontWeight: '900', textShadow: '0 4px 20px rgba(0,0,0,0.8)'
            }}>Your Documents</div>
          </h1>

          <p style={{
            fontSize: '1.3rem', marginBottom: '3rem', color: 'rgba(255,255,255,0.9)',
            maxWidth: '700px', lineHeight: 1.6, fontWeight: 400,
            textAlign: 'center'
          }} className="fade-in">
            Transform any document into an intelligent conversation. 
            Upload PDFs, ask questions in natural language, and get instant AI-powered insights.
          </p>

          <div style={{display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap', justifyContent: 'center'}}>
            <Link
              to="/chat"
              style={{
                display: 'inline-flex', alignItems: 'center', padding: '1rem 2rem',
                background: 'white', color: '#667eea',
                borderRadius: '8px', fontSize: '1.1rem', fontWeight: '600',
                textDecoration: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
              }}
            >
              Get Started
            </Link>
            
            <Link
              to="/demo"
              style={{
                display: 'inline-flex', alignItems: 'center', padding: '1rem 2rem',
                background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white',
                borderRadius: '8px', fontSize: '1.1rem', fontWeight: '600',
                textDecoration: 'none', boxShadow: '0 4px 15px rgba(102,126,234,0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 8px 25px rgba(102,126,234,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(102,126,234,0.3)';
              }}
            >
              Demo
            </Link>
          </div>
        </section>

        <section style={{
          padding: '6rem 0',
          background: 'rgba(255,255,255,0.05)',
          backdropFilter: 'blur(10px)',
          borderRadius: '30px',
          margin: '2rem 0',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{textAlign: 'center', marginBottom: '5rem'}}>
            <div style={{
              display: 'inline-block',
              padding: '0.5rem 1.5rem',
              background: 'rgba(255,255,255,0.1)',
              borderRadius: '25px',
              marginBottom: '2rem',
              border: '1px solid rgba(255,255,255,0.2)'
            }}>
              <span style={{
                fontSize: '0.9rem',
                fontWeight: '600',
                color: 'white',
                letterSpacing: '1px'
              }}>POWERFUL FEATURES</span>
            </div>
            <h2 style={{
              fontSize: '3rem', fontWeight: 700, marginBottom: '1.5rem',
              color: 'white', textShadow: '0 4px 20px rgba(0,0,0,0.5)',
              fontFamily: '"Poppins", sans-serif'
            }}>
              Why Choose DocChat?
            </h2>
            <p style={{
              fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)', maxWidth: '600px',
              margin: '0 auto', lineHeight: 1.6, fontWeight: 400
            }}>
              Discover the advanced capabilities that make document interaction effortless and intelligent.
            </p>
          </div>
          
          <div style={{
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
            gap: '2.5rem',
            padding: '0 2rem'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              padding: '2.5rem',
              border: '1px solid rgba(255,255,255,0.2)',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                boxShadow: '0 10px 30px rgba(255,107,107,0.3)'
              }}>

                <FileText size={36} color="white" />
              </div>
              <h3 style={{
                fontSize: '1.4rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '1rem'
              }}>Smart Document Upload</h3>
              <p style={{
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.6,
                fontSize: '1rem'
              }}>
                Seamlessly upload PDFs, Word docs, and text files. Our AI instantly processes and understands your content structure.
              </p>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              padding: '2.5rem',
              border: '1px solid rgba(255,255,255,0.2)',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                boxShadow: '0 10px 30px rgba(102,126,234,0.3)'
              }}>
                <MessageSquare size={36} color="white" />
              </div>
              <h3 style={{
                fontSize: '1.4rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '1rem'
              }}>Natural Conversations</h3>
              <p style={{
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.6,
                fontSize: '1rem'
              }}>
                Ask questions in plain English and get precise answers with source citations. No technical knowledge required.
              </p>
            </div>

            <div style={{
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(15px)',
              borderRadius: '20px',
              padding: '2.5rem',
              border: '1px solid rgba(255,255,255,0.2)',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-10px)';
              e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                boxShadow: '0 10px 30px rgba(79,172,254,0.3)'
              }}>
                <Zap size={36} color="white" />
              </div>
              <h3 style={{
                fontSize: '1.4rem',
                fontWeight: '700',
                color: 'white',
                marginBottom: '1rem'
              }}>Lightning Fast Results</h3>
              <p style={{
                color: 'rgba(255,255,255,0.8)',
                lineHeight: 1.6,
                fontSize: '1rem'
              }}>
                Get instant responses powered by advanced AI. Process large documents in seconds, not minutes.
              </p>
            </div>
          </div>

          <div style={{
            marginTop: '5rem',
            padding: '3rem 2rem',
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem',
              textAlign: 'center'
            }}>
              <div>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '0.5rem'
                }}>10K+</div>
                <div style={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '1rem'
                }}>Documents Processed</div>
              </div>
              <div>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '0.5rem'
                }}>95%</div>
                <div style={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '1rem'
                }}>Accuracy Rate</div>
              </div>
              <div>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '0.5rem'
                }}>2s</div>
                <div style={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '1rem'
                }}>Average Response Time</div>
              </div>
              <div>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  color: 'white',
                  marginBottom: '0.5rem'
                }}>24/7</div>
                <div style={{
                  color: 'rgba(255,255,255,0.7)',
                  fontSize: '1rem'
                }}>Available Support</div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}