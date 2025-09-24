import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Home, Info, Users, Target, Lightbulb } from "lucide-react";

export default function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      padding: '2rem',
      fontFamily: '"Poppins", sans-serif'
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        background: 'rgba(255,255,255,0.95)',
        borderRadius: '20px',
        padding: '3rem',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        backdropFilter: 'blur(10px)'
      }}>

        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          paddingBottom: '1rem',
          borderBottom: '1px solid #e9ecef'
        }}>
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              color: '#667eea',
              textDecoration: 'none',
              fontSize: '1rem',
              fontWeight: '600'
            }}
          >
            <Home style={{marginRight: '0.5rem'}} size={20} />
            Back to Home
          </Link>
        </div>

        <div style={{
          textAlign: 'center',
          marginBottom: '3rem'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '1rem'
          }}>
            <Info style={{
              width: '3rem',
              height: '3rem',
              color: '#667eea',
              marginRight: '1rem'
            }} />
            <h1 style={{
              fontSize: '2.5rem',
              fontWeight: '700',
              color: '#333',
              margin: 0
            }}>
              About DocChat
            </h1>
          </div>
          <p style={{color: '#666', fontSize: '1.1rem'}}>
            Revolutionizing document interaction with AI
          </p>
        </div>

        <div style={{
          marginBottom: '3rem',
          padding: '2rem',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '15px',
          color: 'white',
          textAlign: 'center'
        }}>
          <Target style={{
            width: '3rem',
            height: '3rem',
            margin: '0 auto 1rem',
            display: 'block'
          }} />
          <h2 style={{fontSize: '1.8rem', marginBottom: '1rem'}}>Our Mission</h2>
          <p style={{fontSize: '1.1rem', lineHeight: 1.6, opacity: 0.9}}>
            To make document analysis and information extraction as simple as having a conversation. 
            We believe everyone should be able to unlock insights from their documents instantly.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>

          <div style={{
            padding: '2rem',
            background: '#f8f9fa',
            borderRadius: '15px',
            border: '2px solid #e9ecef'
          }}>
            <Lightbulb style={{
              width: '2.5rem',
              height: '2.5rem',
              color: '#667eea',
              marginBottom: '1rem'
            }} />
            <h3 style={{color: '#333', marginBottom: '1rem'}}>What We Do</h3>
            <p style={{color: '#666', lineHeight: 1.6}}>
              We've built an AI-powered platform that transforms static documents into interactive conversations. 
              Upload any document and start asking questions in natural language.
            </p>
          </div>

          <div style={{
            padding: '2rem',
            background: '#f8f9fa',
            borderRadius: '15px',
            border: '2px solid #e9ecef'
          }}>
            <Users style={{
              width: '2.5rem',
              height: '2.5rem',
              color: '#667eea',
              marginBottom: '1rem'
            }} />
            <h3 style={{color: '#333', marginBottom: '1rem'}}>Our Team</h3>
            <p style={{color: '#666', lineHeight: 1.6}}>
              We're a passionate team of AI researchers, engineers, and designers dedicated to making 
              information more accessible and actionable for everyone.
            </p>
          </div>
        </div>

        <div style={{
          marginBottom: '3rem',
          lineHeight: 1.8,
          color: '#333'
        }}>
          <h2 style={{color: '#667eea', marginBottom: '1.5rem', textAlign: 'center'}}>
            Cutting-Edge Technology
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            <div style={{textAlign: 'center', padding: '1rem'}}>
              <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🧠</div>
              <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Advanced NLP</h4>
              <p style={{fontSize: '0.9rem', color: '#666'}}>Natural language processing for human-like understanding</p>
            </div>
            <div style={{textAlign: 'center', padding: '1rem'}}>
              <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>🔒</div>
              <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Secure Processing</h4>
              <p style={{fontSize: '0.9rem', color: '#666'}}>Enterprise-grade security for your sensitive documents</p>
            </div>
            <div style={{textAlign: 'center', padding: '1rem'}}>
              <div style={{fontSize: '2rem', marginBottom: '0.5rem'}}>⚡</div>
              <h4 style={{color: '#667eea', marginBottom: '0.5rem'}}>Lightning Fast</h4>
              <p style={{fontSize: '0.9rem', color: '#666'}}>Instant responses powered by optimized AI models</p>
            </div>
          </div>
        </div>

        <div style={{
          padding: '2rem',
          background: 'linear-gradient(135deg, #f093fb, #f5576c)',
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h3 style={{fontSize: '1.5rem', marginBottom: '1rem'}}>Get in Touch</h3>
          <p style={{marginBottom: '1.5rem', opacity: 0.9}}>
            Have questions or want to learn more? We'd love to hear from you!
          </p>
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            flexWrap: 'wrap'
          }}>
            <div>📧 support@docchat.ai</div>
            <div>📞 +91 98765 43210</div>
          </div>
        </div>
      </div>
    </div>
  );
}