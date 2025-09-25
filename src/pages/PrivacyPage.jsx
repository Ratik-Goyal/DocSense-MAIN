import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Home, Shield } from "lucide-react";

export default function PrivacyPage() {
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
        maxWidth: '800px',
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
            <Shield style={{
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
              Privacy Policy
            </h1>
          </div>
          <p style={{color: '#666', fontSize: '1.1rem'}}>
            Your privacy is important to us
          </p>
        </div>

        <div style={{
          lineHeight: 1.8,
          color: '#333'
        }}>
          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>1. Information We Collect</h2>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Personal Information</h3>
            <p style={{marginBottom: '1rem'}}>We collect information you provide directly to us, including:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li>Account information (name, email address, phone number)</li>
              <li>Profile information and preferences</li>
              <li>Payment and billing information</li>
              <li>Communication records and support requests</li>
            </ul>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Document Data</h3>
            <p style={{marginBottom: '1rem'}}>When you upload documents, we collect:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li>Document content and metadata</li>
              <li>File names, sizes, and formats</li>
              <li>Upload timestamps and processing logs</li>
              <li>Chat interactions and AI-generated responses</li>
            </ul>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Technical Information</h3>
            <p style={{marginBottom: '1rem'}}>We automatically collect certain technical information:</p>
            <ul style={{marginLeft: '1.5rem'}}>
              <li>IP addresses and device identifiers</li>
              <li>Browser type, version, and operating system</li>
              <li>Usage patterns and feature interactions</li>
              <li>Performance metrics and error logs</li>
            </ul>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>2. How We Use Your Information</h2>
            <p style={{marginBottom: '1rem'}}>We use collected information for the following purposes:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li><strong>Service Provision:</strong> Process documents, generate AI responses, and maintain chat functionality</li>
              <li><strong>Account Management:</strong> Create and manage user accounts, authenticate users, and provide customer support</li>
              <li><strong>Service Improvement:</strong> Analyze usage patterns, improve AI accuracy, and develop new features</li>
              <li><strong>Communication:</strong> Send service updates, security alerts, and respond to inquiries</li>
              <li><strong>Legal Compliance:</strong> Comply with applicable laws, regulations, and legal processes</li>
              <li><strong>Security:</strong> Detect and prevent fraud, abuse, and security incidents</li>
            </ul>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>3. Data Security & Protection</h2>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Encryption</h3>
            <p style={{marginBottom: '1rem'}}>All data is encrypted in transit using TLS 1.3 and at rest using AES-256 encryption. Document processing occurs in secure, isolated environments.</p>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Access Controls</h3>
            <p style={{marginBottom: '1rem'}}>We implement strict access controls, multi-factor authentication, and regular security audits. Only authorized personnel have access to user data on a need-to-know basis.</p>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Data Retention</h3>
            <p style={{marginBottom: '1rem'}}>Documents are retained according to your subscription plan. Free accounts: 30 days, Premium accounts: unlimited duration. You can delete documents at any time.</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>4. AI Processing & Third Parties</h2>
            <p style={{marginBottom: '1rem'}}>Your documents are processed using our proprietary AI models hosted on secure cloud infrastructure. We do not:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li>Share document content with third-party AI providers</li>
              <li>Use your documents to train external AI models</li>
              <li>Sell or rent your personal information</li>
              <li>Share data for marketing purposes without consent</li>
            </ul>
            <p>We may share aggregated, anonymized usage statistics for research and improvement purposes.</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>5. Your Rights & Choices</h2>
            <p style={{marginBottom: '1rem'}}>You have the following rights regarding your personal information:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li><strong>Access:</strong> Request copies of your personal data</li>
              <li><strong>Correction:</strong> Update or correct inaccurate information</li>
              <li><strong>Deletion:</strong> Request deletion of your account and associated data</li>
              <li><strong>Portability:</strong> Export your data in a machine-readable format</li>
              <li><strong>Restriction:</strong> Limit how we process your information</li>
              <li><strong>Objection:</strong> Object to certain types of processing</li>
            </ul>
            <p>To exercise these rights, contact us at support@DocSense.ai with your request and account verification.</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>6. International Data Transfers</h2>
            <p style={{marginBottom: '1rem'}}>DocChat operates globally and may transfer your information to countries other than your own. We ensure adequate protection through:</p>
            <ul style={{marginLeft: '1.5rem'}}>
              <li>Standard Contractual Clauses approved by regulatory authorities</li>
              <li>Adequacy decisions for countries with equivalent protection</li>
              <li>Certification under recognized privacy frameworks</li>
            </ul>
          </section>

          <section style={{marginBottom: '2rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>7. Updates to This Policy</h2>
            <p style={{marginBottom: '1rem'}}>We may update this Privacy Policy periodically. We will notify you of material changes via email or through the service. Continued use after changes constitutes acceptance of the updated policy.</p>
            <p><strong>Last Updated:</strong> January 2024</p>
          </section>

          <section style={{marginBottom: '2rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>8. Contact Information</h2>
            <p style={{marginBottom: '1rem'}}>For questions about this Privacy Policy or to exercise your rights, contact us:</p>
            <div style={{background: '#f8f9fa', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e9ecef'}}>
              <p style={{margin: '0 0 0.5rem'}}><strong>Email:</strong> support@DocSense.ai</p>
              <p style={{margin: '0 0 0.5rem'}}><strong>Phone:</strong> +91 98765 43210</p>
              <p style={{margin: '0'}}><strong>Response Time:</strong> Within 48 hours for privacy-related inquiries</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}