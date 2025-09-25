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
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      padding: '2rem',
      fontFamily: '"Inter", sans-serif'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        background: 'rgba(255,255,255,0.05)',
        borderRadius: '24px',
        padding: '4rem',
        boxShadow: '0 25px 80px rgba(0,0,0,0.4)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.1)',
        color: 'white'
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
              fontSize: '3.5rem',
              fontWeight: '800',
              color: 'white',
              margin: 0,
              background: 'linear-gradient(135deg, #60a5fa, #a78bfa)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              About DocSense
            </h1>
          </div>
          <p style={{color: 'rgba(255,255,255,0.8)', fontSize: '1.3rem', fontWeight: '300'}}>
            Revolutionizing document interaction with AI-powered intelligence
          </p>
        </div>

        <div style={{
          marginBottom: '3rem',
          padding: '2.5rem',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '20px',
          color: 'white',
          textAlign: 'center',
          boxShadow: '0 15px 35px rgba(102,126,234,0.3)'
        }}>
          <Target style={{
            width: '4rem',
            height: '4rem',
            margin: '0 auto 1.5rem',
            display: 'block'
          }} />
          <h2 style={{fontSize: '2.2rem', marginBottom: '1.5rem', fontWeight: '700'}}>Our Mission</h2>
          <p style={{fontSize: '1.2rem', lineHeight: 1.7, opacity: 0.95, maxWidth: '600px', margin: '0 auto'}}>
            To democratize document intelligence by transforming static files into interactive, conversational experiences. 
            We envision a world where extracting insights from any document is as natural as asking a question to a colleague.
          </p>
        </div>

        <div style={{
          marginBottom: '4rem',
          textAlign: 'center'
        }}>
          <h2 style={{fontSize: '2rem', color: 'white', marginBottom: '2rem', fontWeight: '700'}}>Why DocSense Matters</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{
              padding: '2rem',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '15px',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>📊</div>
              <h4 style={{color: 'white', marginBottom: '1rem', fontSize: '1.3rem'}}>Data Overload</h4>
              <p style={{color: 'rgba(255,255,255,0.8)', lineHeight: 1.6}}>
                Organizations process thousands of documents daily. Traditional methods of analysis are time-consuming and error-prone, 
                leading to missed opportunities and inefficient decision-making.
              </p>
            </div>
            <div style={{
              padding: '2rem',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '15px',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🎯</div>
              <h4 style={{color: 'white', marginBottom: '1rem', fontSize: '1.3rem'}}>Precision & Speed</h4>
              <p style={{color: 'rgba(255,255,255,0.8)', lineHeight: 1.6}}>
                Our AI-powered solution processes documents in seconds, not hours. Extract key information, 
                generate summaries, and answer complex queries with unprecedented accuracy and speed.
              </p>
            </div>
            <div style={{
              padding: '2rem',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: '15px',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)'
            }}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🚀</div>
              <h4 style={{color: 'white', marginBottom: '1rem', fontSize: '1.3rem'}}>Future-Ready</h4>
              <p style={{color: 'rgba(255,255,255,0.8)', lineHeight: 1.6}}>
                Built on cutting-edge transformer architecture and continuously learning algorithms, 
                DocSense evolves with your needs and stays ahead of industry standards.
              </p>
            </div>
          </div>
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
          marginBottom: '4rem',
          lineHeight: 1.8,
          color: '#333'
        }}>
          <h2 style={{color: '#667eea', marginBottom: '2rem', textAlign: 'center', fontSize: '2rem', fontWeight: '700'}}>
            Enterprise-Grade Technology Stack
          </h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{textAlign: 'center', padding: '2rem', background: '#f8f9fa', borderRadius: '15px', border: '1px solid #e9ecef'}}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🧠</div>
              <h4 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.3rem'}}>Advanced NLP Engine</h4>
              <p style={{fontSize: '1rem', color: '#666', lineHeight: 1.6}}>
                Powered by state-of-the-art transformer models including GPT-4 and custom-trained domain-specific models. 
                Understands context, nuance, and technical terminology across multiple languages and document types.
              </p>
            </div>
            <div style={{textAlign: 'center', padding: '2rem', background: '#f8f9fa', borderRadius: '15px', border: '1px solid #e9ecef'}}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>🔒</div>
              <h4 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.3rem'}}>Zero-Trust Security</h4>
              <p style={{fontSize: '1rem', color: '#666', lineHeight: 1.6}}>
                SOC 2 Type II compliant with end-to-end encryption, role-based access controls, and audit trails. 
                Your documents are processed securely and never stored permanently on our servers.
              </p>
            </div>
            <div style={{textAlign: 'center', padding: '2rem', background: '#f8f9fa', borderRadius: '15px', border: '1px solid #e9ecef'}}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>⚡</div>
              <h4 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.3rem'}}>Scalable Infrastructure</h4>
              <p style={{fontSize: '1rem', color: '#666', lineHeight: 1.6}}>
                Cloud-native architecture with auto-scaling capabilities. Process thousands of documents simultaneously 
                with sub-second response times and 99.9% uptime guarantee.
              </p>
            </div>
          </div>
        </div>

        <div style={{
          marginBottom: '4rem',
          padding: '3rem',
          background: 'linear-gradient(135deg, #e3f2fd, #f3e5f5)',
          borderRadius: '20px',
          border: '1px solid #e1f5fe'
        }}>
          <h2 style={{color: '#333', marginBottom: '2rem', textAlign: 'center', fontSize: '2rem', fontWeight: '700'}}>Industry Applications</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}>
            <div style={{textAlign: 'left', padding: '1.5rem'}}>
              <h4 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.2rem'}}>📋 Legal & Compliance</h4>
              <p style={{color: '#666', fontSize: '0.95rem', lineHeight: 1.6}}>
                Contract analysis, due diligence, regulatory compliance, and legal research with citation tracking.
              </p>
            </div>
            <div style={{textAlign: 'left', padding: '1.5rem'}}>
              <h4 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.2rem'}}>🏥 Healthcare</h4>
              <p style={{color: '#666', fontSize: '0.95rem', lineHeight: 1.6}}>
                Medical record analysis, research paper summarization, and clinical trial documentation processing.
              </p>
            </div>
            <div style={{textAlign: 'left', padding: '1.5rem'}}>
              <h4 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.2rem'}}>💼 Financial Services</h4>
              <p style={{color: '#666', fontSize: '0.95rem', lineHeight: 1.6}}>
                Financial report analysis, risk assessment, audit documentation, and regulatory filing processing.
              </p>
            </div>
            <div style={{textAlign: 'left', padding: '1.5rem'}}>
              <h4 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.2rem'}}>🎓 Education & Research</h4>
              <p style={{color: '#666', fontSize: '0.95rem', lineHeight: 1.6}}>
                Academic paper analysis, thesis research, curriculum development, and educational content creation.
              </p>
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
            <div>📧 support@DocSense.ai</div>
            <div>📞 +91 98765 43210</div>
          </div>
        </div>
      </div>
    </div>
  );
}