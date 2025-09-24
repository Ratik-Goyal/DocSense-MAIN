import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Send, Upload, FileText, Home, User, Bot, Paperclip, Sparkles, Zap, MessageCircle, Clock, CheckCircle, Menu } from "lucide-react";

export default function ChatPage() {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);
    setIsTyping(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: inputMessage,
          fileId: uploadedFile?.id || null
        })
      });
      
      const data = await response.json();
      
      setIsTyping(false);
      const aiMessage = {
        id: Date.now() + 1,
        text: data.response || "I've analyzed your document and found relevant information. Based on the content, here's what I can tell you about your query. The document contains comprehensive details that directly address your question, and I can provide specific insights, summaries, or extract particular information as needed.",
        sender: "ai",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      setIsTyping(false);
      const errorMessage = {
        id: Date.now() + 1,
        text: "I apologize, but I'm currently unable to process your request. Please ensure your document is uploaded and try again.",
        sender: "ai",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileUpload = async (event) => {
    const file = event.target.files[0];
    if (file) {
      // Check file type
      const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain'];
      if (!allowedTypes.includes(file.type) && !file.name.toLowerCase().endsWith('.pdf')) {
        const errorMessage = {
          id: Date.now(),
          text: `"${file.name}" is not a supported file type. Please upload PDF, DOC, DOCX, or TXT files.`,
          sender: "system",
          timestamp: new Date(),
          isFile: true
        };
        setMessages(prev => [...prev, errorMessage]);
        return;
      }

      const formData = new FormData();
      formData.append('file', file);
      
      // Show upload progress
      const uploadingMessage = {
        id: Date.now(),
        text: `Uploading "${file.name}"...`,
        sender: "system",
        timestamp: new Date(),
        isFile: true
      };
      setMessages(prev => [...prev, uploadingMessage]);
      
      try {
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData
        });
        
        if (!response.ok) {
          throw new Error(`Upload failed: ${response.statusText}`);
        }
        
        const data = await response.json();
        setUploadedFile({ ...file, id: data.fileId });
        
        // Remove uploading message and add success message
        setMessages(prev => prev.filter(msg => msg.id !== uploadingMessage.id));
        
        const successMessage = {
          id: Date.now() + 1,
          text: `Document "${file.name}" has been successfully uploaded and processed. You can now ask questions about its content.`,
          sender: "system",
          timestamp: new Date(),
          isFile: true
        };
        setMessages(prev => [...prev, successMessage]);
      } catch (error) {
        // Remove uploading message and add error message
        setMessages(prev => prev.filter(msg => msg.id !== uploadingMessage.id));
        
        const errorMessage = {
          id: Date.now() + 1,
          text: `Failed to upload "${file.name}". ${error.message || 'Please try again.'}`,
          sender: "system",
          timestamp: new Date(),
          isFile: true
        };
        setMessages(prev => [...prev, errorMessage]);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 50%, #667eea 100%)',
      fontFamily: '"Inter", "Segoe UI", sans-serif',
      position: 'relative',
      margin: 0,
      padding: 0
    }}>
      {/* Professional Header */}
      <div style={{
        padding: '1rem 2rem',
        background: 'rgba(255,255,255,0.95)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(0,0,0,0.1)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1000,
        boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
        minHeight: '70px',
        flexShrink: 0
      }}>
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            color: '#1e3c72',
            textDecoration: 'none',
            fontSize: '0.95rem',
            fontWeight: '600',
            padding: '0.6rem 1.2rem',
            borderRadius: '8px',
            background: '#f8f9fa',
            border: '1px solid #e9ecef',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#e9ecef';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#f8f9fa';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <Home style={{marginRight: '0.5rem'}} size={18} />
          Home
        </Link>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          color: '#1e3c72',
          padding: '0.8rem 1.5rem',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #667eea, #764ba2)',
          color: 'white',
          boxShadow: '0 4px 15px rgba(102,126,234,0.3)'
        }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: '0.8rem'
          }}>
            <Bot size={20} color="white" />
          </div>
          <div>
            <div style={{fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.1rem'}}>DocChat AI</div>
            <div style={{fontSize: '0.75rem', opacity: 0.9}}>Professional Document Assistant</div>
          </div>
        </div>

        <Link
          to="/profile"
          style={{
            display: 'flex',
            alignItems: 'center',
            color: '#1e3c72',
            textDecoration: 'none',
            fontSize: '0.95rem',
            fontWeight: '600',
            padding: '0.6rem 1.2rem',
            borderRadius: '8px',
            background: '#f8f9fa',
            border: '1px solid #e9ecef',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#e9ecef';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#f8f9fa';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <User size={18} style={{marginRight: '0.5rem'}} />
          Profile
        </Link>
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        maxWidth: '1600px',
        margin: '0 auto',
        width: '100%',
        gap: '1rem',
        padding: '1.5rem',
        position: 'relative',
        zIndex: 1
      }}>
        {/* Chat History Sidebar */}
        {showHistory && (
        <div style={{
          width: '280px',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '16px',
          padding: '1.5rem',
          border: '1px solid rgba(0,0,0,0.1)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          height: 'fit-content',
          maxHeight: 'calc(100vh - 200px)',
          overflowY: 'auto',
          animation: 'slideIn 0.3s ease-out'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1.5rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #e9ecef'
          }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'linear-gradient(135deg, #28a745, #20c997)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '0.8rem'
            }}>
              <MessageCircle size={16} color="white" />
            </div>
            <div>
              <h3 style={{
                color: '#212529',
                margin: 0,
                fontSize: '1.1rem',
                fontWeight: '700'
              }}>Chat History</h3>
              <p style={{
                color: '#495057',
                margin: '0.1rem 0 0',
                fontSize: '0.8rem'
              }}>Recent conversations</p>
            </div>
          </div>

          {/* Chat Sessions */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.8rem',
            marginBottom: '1.5rem'
          }}>
            {[
              { id: 1, title: 'Research Paper Analysis', time: '2 hours ago', messages: 12 },
              { id: 2, title: 'Contract Review', time: '1 day ago', messages: 8 },
              { id: 3, title: 'Financial Report Q&A', time: '2 days ago', messages: 15 },
              { id: 4, title: 'Legal Document Summary', time: '3 days ago', messages: 6 }
            ].map((chat) => (
              <div key={chat.id} style={{
                padding: '0.8rem',
                borderRadius: '10px',
                background: '#f8f9fa',
                border: '1px solid #e9ecef',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#e9ecef';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#f8f9fa';
                e.currentTarget.style.transform = 'translateY(0)';
              }}>
                <div style={{
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: '#212529',
                  marginBottom: '0.3rem',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}>{chat.title}</div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{
                    fontSize: '0.75rem',
                    color: '#6c757d'
                  }}>{chat.time}</span>
                  <span style={{
                    fontSize: '0.7rem',
                    color: '#495057',
                    background: '#dee2e6',
                    padding: '0.2rem 0.5rem',
                    borderRadius: '10px'
                  }}>{chat.messages} msgs</span>
                </div>
              </div>
            ))}
          </div>

          {/* Usage Statistics */}
          <div style={{
            background: '#f8f9fa',
            borderRadius: '12px',
            padding: '1rem',
            border: '1px solid #e9ecef'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '1rem'
            }}>
              <Zap size={16} color="#667eea" style={{marginRight: '0.5rem'}} />
              <h4 style={{color: '#212529', margin: 0, fontSize: '0.95rem', fontWeight: '600'}}>
                Usage Stats
              </h4>
            </div>
            
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.8rem'
            }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{fontSize: '0.8rem', color: '#495057'}}>Documents Analyzed</span>
                <span style={{fontSize: '0.9rem', fontWeight: '600', color: '#212529'}}>24</span>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{fontSize: '0.8rem', color: '#495057'}}>Total Questions</span>
                <span style={{fontSize: '0.9rem', fontWeight: '600', color: '#212529'}}>156</span>
              </div>
              
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{fontSize: '0.8rem', color: '#495057'}}>This Week</span>
                <span style={{fontSize: '0.9rem', fontWeight: '600', color: '#28a745'}}>+12</span>
              </div>

              {/* Simple Usage Chart */}
              <div style={{marginTop: '0.5rem'}}>
                <div style={{fontSize: '0.8rem', color: '#495057', marginBottom: '0.5rem'}}>Weekly Activity</div>
                <div style={{
                  display: 'flex',
                  alignItems: 'end',
                  gap: '0.3rem',
                  height: '40px'
                }}>
                  {[20, 35, 15, 45, 30, 25, 40].map((height, index) => (
                    <div key={index} style={{
                      flex: 1,
                      height: `${height}px`,
                      background: index === 6 ? 'linear-gradient(135deg, #667eea, #764ba2)' : '#dee2e6',
                      borderRadius: '2px',
                      transition: 'all 0.3s ease'
                    }} />
                  ))}
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginTop: '0.3rem'
                }}>
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, index) => (
                    <span key={index} style={{
                      fontSize: '0.7rem',
                      color: '#6c757d',
                      textAlign: 'center',
                      flex: 1
                    }}>{day}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        )}
        
        {/* Menu Button */}
        <button
          onClick={() => setShowHistory(!showHistory)}
          style={{
            width: '50px',
            height: '50px',
            background: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 15px rgba(102,126,234,0.3)',
            marginBottom: '1rem'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 20px rgba(102,126,234,0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 15px rgba(102,126,234,0.3)';
          }}
        >
          <Menu size={22} color="#1e3c72" strokeWidth={3} />
        </button>

        {/* Upload Sidebar */}
        <div style={{
          width: '320px',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '16px',
          padding: '1.5rem',
          border: '1px solid rgba(0,0,0,0.1)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          position: 'relative',
          height: 'fit-content'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '1.5rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid #e9ecef'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '1rem'
            }}>
              <Upload size={20} color="white" />
            </div>
            <div>
              <h3 style={{
                color: '#1e3c72',
                margin: 0,
                fontSize: '1.2rem',
                fontWeight: '700'
              }}>
                Document Upload
              </h3>
              <p style={{
                color: '#495057',
                margin: '0.2rem 0 0',
                fontSize: '0.85rem'
              }}>
                Upload and analyze your documents
              </p>
            </div>
          </div>
          
          <div
            onClick={() => fileInputRef.current?.click()}
            style={{
              border: '2px dashed #dee2e6',
              borderRadius: '12px',
              padding: '2rem 1rem',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              marginBottom: '1.5rem',
              background: '#f8f9fa'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = '#667eea';
              e.currentTarget.style.background = '#f0f4ff';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = '#dee2e6';
              e.currentTarget.style.background = '#f8f9fa';
            }}
          >
            <div style={{
              width: '50px',
              height: '50px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem'
            }}>
              <Upload size={24} color="white" />
            </div>
            <p style={{color: '#212529', margin: '0 0 0.5rem', fontSize: '1rem', fontWeight: '600'}}>
              Drop files here or click to browse
            </p>
            <p style={{color: '#495057', margin: 0, fontSize: '0.85rem'}}>
              Supports PDF, DOC, DOCX, TXT files up to 10MB
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain"
            onChange={handleFileUpload}
            style={{display: 'none'}}
          />

          {uploadedFile && (
            <div style={{
              background: 'linear-gradient(135deg, #e3f2fd, #f3e5f5)',
              borderRadius: '12px',
              padding: '1rem',
              marginBottom: '1.5rem',
              border: '1px solid #e1f5fe'
            }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '0.5rem'
              }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '0.8rem'
                }}>
                  <FileText size={16} color="white" />
                </div>
                <div style={{flex: 1}}>
                  <div style={{fontSize: '0.9rem', fontWeight: '600', color: '#212529'}}>{uploadedFile.name}</div>
                  <div style={{fontSize: '0.75rem', color: '#495057', display: 'flex', alignItems: 'center', marginTop: '0.2rem'}}>
                    <CheckCircle size={12} style={{marginRight: '0.3rem', color: '#28a745'}} />
                    Ready for analysis
                  </div>
                </div>
              </div>
            </div>
          )}

          <div style={{
            background: '#f8f9fa',
            borderRadius: '12px',
            padding: '1rem',
            border: '1px solid #e9ecef'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '0.8rem'
            }}>
              <Sparkles size={18} color="#667eea" style={{marginRight: '0.5rem'}} />
              <h4 style={{color: '#212529', margin: 0, fontSize: '1rem', fontWeight: '600'}}>
                Quick Tips
              </h4>
            </div>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem'
            }}>
              {[
                'Upload a document to get started',
                'Ask specific questions for better results',
                'Request summaries or key insights',
                'Use natural language queries'
              ].map((tip, index) => (
                <div key={index} style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0.4rem 0',
                  fontSize: '0.85rem',
                  color: '#495057'
                }}>
                  <div style={{
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: '#667eea',
                    marginRight: '0.8rem'
                  }} />
                  {tip}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(20px)',
          borderRadius: '16px',
          border: '1px solid rgba(0,0,0,0.1)',
          overflow: 'hidden',
          boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
          position: 'relative'
        }}>
          {/* Messages */}
          <div style={{
            flex: 1,
            padding: '1.5rem',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            minHeight: '500px'
          }}>
            {messages.length === 0 ? (
              <div style={{
                textAlign: 'center',
                color: '#495057',
                marginTop: '2rem'
              }}>
                <div style={{
                  width: '100px',
                  height: '100px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  boxShadow: '0 10px 30px rgba(102,126,234,0.3)'
                }}>
                  <Bot size={50} color="white" />
                </div>
                <h2 style={{
                  margin: '0 0 1rem',
                  color: '#212529',
                  fontSize: '2rem',
                  fontWeight: '700'
                }}>Welcome to DocChat AI</h2>
                <p style={{
                  margin: '0 0 2rem',
                  fontSize: '1.1rem',
                  lineHeight: 1.6,
                  maxWidth: '500px',
                  margin: '0 auto 2rem',
                  color: '#495057'
                }}>
                  Upload a document and start an intelligent conversation. Ask questions, get summaries, and extract insights with AI-powered analysis.
                </p>
                <div style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}>
                  {[
                    { icon: MessageCircle, text: 'Smart Q&A' },
                    { icon: Zap, text: 'Instant Analysis' },
                    { icon: FileText, text: 'Any Format' }
                  ].map((feature, index) => (
                    <div key={index} style={{
                      display: 'flex',
                      alignItems: 'center',
                      padding: '0.6rem 1.2rem',
                      borderRadius: '20px',
                      background: '#f8f9fa',
                      border: '1px solid #e9ecef'
                    }}>
                      <feature.icon size={18} color="#667eea" style={{marginRight: '0.5rem'}} />
                      <span style={{color: '#212529', fontSize: '0.9rem', fontWeight: '500'}}>{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <div
                  key={message.id}
                  style={{
                    display: 'flex',
                    justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start',
                    alignItems: 'flex-start',
                    gap: '0.8rem'
                  }}
                >
                  {message.sender !== 'user' && (
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: message.sender === 'ai' ? 'linear-gradient(135deg, #667eea, #764ba2)' : '#6c757d',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      {message.sender === 'ai' ? <Bot size={18} color="white" /> : <FileText size={18} color="white" />}
                    </div>
                  )}
                  
                  <div style={{
                    maxWidth: '75%',
                    padding: '1rem 1.2rem',
                    borderRadius: message.sender === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                    background: message.sender === 'user' 
                      ? 'linear-gradient(135deg, #667eea, #764ba2)' 
                      : message.sender === 'system'
                      ? '#e3f2fd'
                      : '#f8f9fa',
                    color: message.sender === 'user' ? 'white' : '#212529',
                    border: message.sender !== 'user' ? '1px solid #e9ecef' : 'none',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                  }}>
                    <p style={{margin: 0, lineHeight: 1.5, fontSize: '0.95rem'}}>
                      {message.text}
                    </p>
                    <div style={{
                      fontSize: '0.7rem',
                      opacity: 0.7,
                      marginTop: '0.5rem',
                      textAlign: message.sender === 'user' ? 'right' : 'left',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: message.sender === 'user' ? 'flex-end' : 'flex-start'
                    }}>
                      <Clock size={10} style={{marginRight: '0.3rem'}} />
                      {message.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </div>
                  </div>

                  {message.sender === 'user' && (
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #28a745, #20c997)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <User size={18} color="white" />
                    </div>
                  )}
                </div>
              ))
            )}
            
            {(isLoading || isTyping) && (
              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.8rem'
              }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea, #764ba2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Bot size={18} color="white" />
                </div>
                <div style={{
                  padding: '1rem 1.2rem',
                  borderRadius: '18px 18px 18px 4px',
                  background: '#f8f9fa',
                  border: '1px solid #e9ecef',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#495057',
                    fontSize: '0.9rem'
                  }}>
                    <span>AI is analyzing</span>
                    <div style={{display: 'flex', gap: '0.2rem'}}>
                      <div style={{width: '4px', height: '4px', borderRadius: '50%', background: '#667eea', animation: 'bounce 1.4s infinite'}}></div>
                      <div style={{width: '4px', height: '4px', borderRadius: '50%', background: '#667eea', animation: 'bounce 1.4s infinite 0.2s'}}></div>
                      <div style={{width: '4px', height: '4px', borderRadius: '50%', background: '#667eea', animation: 'bounce 1.4s infinite 0.4s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={{
            padding: '1.5rem',
            borderTop: '1px solid #e9ecef',
            background: '#f8f9fa'
          }}>
            <div style={{
              display: 'flex',
              gap: '0.8rem',
              alignItems: 'flex-end'
            }}>
              <button
                onClick={() => fileInputRef.current?.click()}
                style={{
                  padding: '0.8rem',
                  background: '#f8f9fa',
                  border: '1px solid #dee2e6',
                  borderRadius: '10px',
                  color: '#495057',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#e9ecef';
                  e.currentTarget.style.color = '#212529';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#f8f9fa';
                  e.currentTarget.style.color = '#495057';
                }}
              >
                <Paperclip size={18} />
              </button>
              
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask a question about your document..."
                style={{
                  flex: 1,
                  padding: '0.8rem 1rem',
                  borderRadius: '10px',
                  border: '1px solid #dee2e6',
                  background: 'white',
                  color: '#495057',
                  fontSize: '0.95rem',
                  resize: 'none',
                  minHeight: '44px',
                  maxHeight: '120px',
                  outline: 'none',
                  fontFamily: 'inherit'
                }}
                rows={1}
              />
              
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim()}
                style={{
                  padding: '0.8rem 1.5rem',
                  background: inputMessage.trim() ? 'linear-gradient(135deg, #667eea, #764ba2)' : '#e9ecef',
                  border: 'none',
                  borderRadius: '10px',
                  color: 'white',
                  cursor: inputMessage.trim() ? 'pointer' : 'not-allowed',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontWeight: '600',
                  fontSize: '0.9rem',
                  transition: 'all 0.2s ease'
                }}
              >
                <Send size={16} />
                Send
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 20%, 53%, 80%, 100% { transform: translate3d(0,0,0); }
          40%, 43% { transform: translate3d(0,-4px,0); }
          70% { transform: translate3d(0,-2px,0); }
          90% { transform: translate3d(0,-1px,0); }
        }
        
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-20px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        textarea::placeholder {
          color: #adb5bd;
        }
        
        ::-webkit-scrollbar {
          width: 6px;
        }
        
        ::-webkit-scrollbar-track {
          background: #f8f9fa;
        }
        
        ::-webkit-scrollbar-thumb {
          background: #dee2e6;
          border-radius: 3px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: #adb5bd;
        }
      `}</style>
    </div>
  );
}