import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp, Home, HelpCircle } from "lucide-react";

export default function FAQPage() {
  const [openItems, setOpenItems] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const faqs = [
    {
      question: "What file formats are supported?",
      answer: "We support PDF, DOC, DOCX, TXT, RTF, and many other document formats. Our AI can analyze and understand content from virtually any text-based document."
    },
    {
      question: "How does the AI understand my documents?",
      answer: "Our advanced AI uses natural language processing and machine learning to analyze your document's content, structure, and context. It creates a comprehensive understanding that allows for intelligent Q&A."
    },
    {
      question: "Is my data secure and private?",
      answer: "Absolutely! We use enterprise-grade encryption for all uploads and storage. Your documents are processed securely and never shared with third parties. You maintain full control over your data."
    },
    {
      question: "What's the difference between Free and Premium plans?",
      answer: "Free plan includes 5 documents per month and basic chat features. Premium offers unlimited documents, advanced AI features, priority support, and enhanced security options."
    },
    {
      question: "How accurate are the AI responses?",
      answer: "Our AI achieves 95%+ accuracy on document-based questions. It provides source citations so you can verify answers and maintains context throughout conversations."
    },
    {
      question: "Can I upload multiple documents at once?",
      answer: "Yes! Premium users can upload multiple documents and ask questions across all of them simultaneously. The AI will search through your entire document library."
    },
    {
      question: "What languages are supported?",
      answer: "We support documents in English, Spanish, French, German, Italian, Portuguese, and many other languages. The AI can respond in your preferred language."
    },
    {
      question: "How do I get started?",
      answer: "Simply click 'Get Started', upload your first document, and start asking questions! No technical setup required - it's that easy."
    },
    {
      question: "What's the maximum file size I can upload?",
      answer: "Free users can upload files up to 10MB. Premium users enjoy up to 100MB per file. For larger documents, consider splitting them into smaller sections."
    },
    {
      question: "Can I delete my uploaded documents?",
      answer: "Yes! You have full control over your documents. You can delete any document from your dashboard at any time, and it will be permanently removed from our servers."
    },
    {
      question: "Does the AI remember previous conversations?",
      answer: "Yes, the AI maintains conversation context within each document session. It remembers your previous questions and answers to provide more relevant follow-up responses."
    },
    {
      question: "Can I share documents with team members?",
      answer: "Premium users can share documents and collaborate with team members. You can set permissions for view-only or full access to shared documents."
    },
    {
      question: "How long are my documents stored?",
      answer: "Free accounts store documents for 30 days. Premium accounts have unlimited storage duration. You'll receive notifications before any automatic deletions."
    },
    {
      question: "Is there an API available for developers?",
      answer: "Yes! We offer a REST API for Premium users to integrate document chat functionality into their own applications. Full documentation is available in your dashboard."
    },
    {
      question: "What happens if I exceed my monthly limits?",
      answer: "Free users will be notified when approaching limits. You can upgrade to Premium anytime or wait for the next month's reset. No documents are lost when limits are reached."
    }
  ];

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
            <HelpCircle style={{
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
              FAQ
            </h1>
          </div>
          <p style={{color: '#666', fontSize: '1.1rem'}}>
            Frequently Asked Questions
          </p>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {faqs.map((faq, index) => (
            <div
              key={index}
              style={{
                border: '2px solid #e9ecef',
                borderRadius: '15px',
                overflow: 'hidden',
                background: '#f8f9fa'
              }}
            >
              <button
                onClick={() => toggleItem(index)}
                style={{
                  width: '100%',
                  padding: '1.5rem',
                  background: 'transparent',
                  border: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  color: '#333',
                  textAlign: 'left'
                }}
              >
                <span>{faq.question}</span>
                {openItems[index] ? (
                  <ChevronUp style={{color: '#667eea'}} size={24} />
                ) : (
                  <ChevronDown style={{color: '#667eea'}} size={24} />
                )}
              </button>
              {openItems[index] && (
                <div style={{
                  padding: '0 1.5rem 1.5rem',
                  color: '#666',
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  borderTop: '1px solid #e9ecef',
                  background: 'white'
                }}>
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div style={{
          marginTop: '3rem',
          padding: '2rem',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          borderRadius: '15px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '1rem'
          }}>
            Still have questions?
          </h3>
          <p style={{
            fontSize: '1rem',
            marginBottom: '1.5rem',
            opacity: 0.9
          }}>
            Our support team is here to help you get the most out of your documents.
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '2rem',
            marginBottom: '1.5rem',
            flexWrap: 'wrap'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '1rem',
              fontWeight: '500'
            }}>
              📧 support@DocSense.ai
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              fontSize: '1rem',
              fontWeight: '500'
            }}>
              📞 +91 98765 43210
            </div>
          </div>
          
          <button style={{
            padding: '1rem 2rem',
            background: 'white',
            color: '#667eea',
            border: 'none',
            borderRadius: '8px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
          }}>
            Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}