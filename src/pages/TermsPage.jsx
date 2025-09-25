import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Home, FileText } from "lucide-react";

export default function TermsPage() {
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
            <FileText style={{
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
              Terms of Service
            </h1>
          </div>
          <p style={{color: '#666', fontSize: '1.1rem'}}>
            Please read these terms carefully
          </p>
        </div>

        <div style={{
          lineHeight: 1.8,
          color: '#333'
        }}>
          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>1. Acceptance of Terms</h2>
            <p style={{marginBottom: '1rem'}}>By accessing, using, or registering for DocSense ("the Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use the Service.</p>
            <p style={{marginBottom: '1rem'}}>These Terms constitute a legally binding agreement between you and DocSense. We may update these Terms periodically, and your continued use constitutes acceptance of any changes.</p>
            <p><strong>Effective Date:</strong> January 2024</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>2. Service Description</h2>
            <p style={{marginBottom: '1rem'}}>DocSense is an AI-powered document analysis platform that enables users to:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li>Upload and process various document formats (PDF, DOC, TXT, etc.)</li>
              <li>Interact with documents through natural language queries</li>
              <li>Receive AI-generated insights and responses</li>
              <li>Manage and organize document libraries</li>
              <li>Access premium features with paid subscriptions</li>
            </ul>
            <p>The Service is provided "as is" and we reserve the right to modify, suspend, or discontinue any aspect of the Service at any time.</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>3. User Accounts & Registration</h2>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Account Creation</h3>
            <p style={{marginBottom: '1rem'}}>To use certain features, you must create an account by providing accurate, current, and complete information. You are responsible for:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li>Maintaining the confidentiality of your account credentials</li>
              <li>All activities that occur under your account</li>
              <li>Notifying us immediately of any unauthorized access</li>
              <li>Ensuring your contact information remains current</li>
            </ul>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Account Termination</h3>
            <p>We may suspend or terminate your account for violations of these Terms, illegal activity, or extended periods of inactivity. You may delete your account at any time through your profile settings.</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>4. Acceptable Use Policy</h2>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Permitted Uses</h3>
            <p style={{marginBottom: '1rem'}}>You may use DocSense for legitimate business, educational, and personal purposes in compliance with applicable laws.</p>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Prohibited Activities</h3>
            <p style={{marginBottom: '1rem'}}>You agree not to:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li>Upload content that is illegal, harmful, threatening, abusive, defamatory, or violates intellectual property rights</li>
              <li>Attempt to reverse engineer, decompile, or extract the underlying AI models</li>
              <li>Use the Service to generate spam, malware, or other harmful content</li>
              <li>Interfere with or disrupt the Service's infrastructure or security measures</li>
              <li>Share account credentials or allow unauthorized access to your account</li>
              <li>Use automated tools to access the Service without permission</li>
              <li>Upload documents containing personal information of others without consent</li>
            </ul>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>5. Subscription Plans & Billing</h2>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Free Plan</h3>
            <p style={{marginBottom: '1rem'}}>Our free plan includes limited document uploads, basic AI features, and 30-day document retention. Usage limits may apply.</p>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Premium Plans</h3>
            <p style={{marginBottom: '1rem'}}>Premium subscriptions offer unlimited documents, advanced features, priority support, and extended retention. Billing occurs monthly or annually as selected.</p>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Payment & Refunds</h3>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li>Payments are processed securely through third-party providers</li>
              <li>Subscriptions auto-renew unless cancelled before the renewal date</li>
              <li>Refunds are available within 14 days of initial purchase</li>
              <li>No refunds for partial billing periods or unused features</li>
            </ul>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>6. Intellectual Property Rights</h2>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Your Content</h3>
            <p style={{marginBottom: '1rem'}}>You retain ownership of documents and content you upload. By using the Service, you grant us a limited license to process, analyze, and store your content solely to provide the Service.</p>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>Our Technology</h3>
            <p style={{marginBottom: '1rem'}}>DocSense, including our AI models, algorithms, and software, is protected by intellectual property laws. You may not copy, modify, or create derivative works without permission.</p>
            <h3 style={{color: '#555', marginBottom: '0.5rem', fontSize: '1.2rem'}}>AI-Generated Content</h3>
            <p>AI responses and insights generated by the Service are provided for informational purposes. You are responsible for verifying accuracy and appropriateness for your use case.</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>7. Service Availability & Performance</h2>
            <p style={{marginBottom: '1rem'}}>We strive to maintain high service availability but do not guarantee uninterrupted access. The Service may be temporarily unavailable due to:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li>Scheduled maintenance and updates</li>
              <li>Technical difficulties or infrastructure issues</li>
              <li>Third-party service dependencies</li>
              <li>Force majeure events beyond our control</li>
            </ul>
            <p>We will provide reasonable notice of planned maintenance when possible.</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>8. Limitation of Liability</h2>
            <p style={{marginBottom: '1rem'}}>To the maximum extent permitted by law, DocSense shall not be liable for:</p>
            <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
              <li>Indirect, incidental, special, or consequential damages</li>
              <li>Loss of profits, data, or business opportunities</li>
              <li>Damages resulting from AI inaccuracies or misinterpretations</li>
              <li>Third-party actions or content</li>
              <li>Service interruptions or data loss</li>
            </ul>
            <p>Our total liability shall not exceed the amount paid by you in the 12 months preceding the claim.</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>9. Indemnification</h2>
            <p>You agree to indemnify and hold DocSense harmless from any claims, damages, or expenses arising from your use of the Service, violation of these Terms, or infringement of third-party rights.</p>
          </section>

          <section style={{marginBottom: '3rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>10. Governing Law & Disputes</h2>
            <p style={{marginBottom: '1rem'}}>These Terms are governed by the laws of India. Any disputes shall be resolved through binding arbitration in accordance with the Arbitration and Conciliation Act, 2015.</p>
            <p>Before initiating formal proceedings, parties agree to attempt good-faith resolution through direct negotiation for 30 days.</p>
          </section>

          <section style={{marginBottom: '2rem'}}>
            <h2 style={{color: '#667eea', marginBottom: '1rem', fontSize: '1.5rem', fontWeight: '600'}}>11. Contact Information</h2>
            <p style={{marginBottom: '1rem'}}>For questions about these Terms of Service or to report violations:</p>
            <div style={{background: '#f8f9fa', padding: '1.5rem', borderRadius: '10px', border: '1px solid #e9ecef'}}>
              <p style={{margin: '0 0 0.5rem'}}><strong>Email:</strong> support@DocSense.ai</p>
              <p style={{margin: '0 0 0.5rem'}}><strong>Phone:</strong> +91 98765 43210</p>
              <p style={{margin: '0 0 0.5rem'}}><strong>Legal Department:</strong> legal@DocSense.ai</p>
              <p style={{margin: '0'}}><strong>Business Hours:</strong> Monday-Friday, 9:00 AM - 6:00 PM IST</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}