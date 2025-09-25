import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, User, Bell, Palette, Shield, Crown, HelpCircle, Settings as SettingsIcon, Home } from 'lucide-react';
import Plans from '../pages/Plans';
import Toast from '../components/Toast';
import './SettingsAnimations.css';

const ToggleSwitch = ({ checked, onChange }) => (
  <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24 }}>
    <input type="checkbox" checked={checked} onChange={onChange} style={{ opacity: 0, width: 0, height: 0 }} />
    <span
      style={{
        position: 'absolute',
        cursor: 'pointer',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: checked ? 'var(--accent-color, #2563eb)' : '#ccc',
        borderRadius: 24,
        transition: '.4s',
      }}
    />
    <span
      style={{
        position: 'absolute',
        height: 18,
        width: 18,
        left: checked ? 22 : 4,
        bottom: 3,
        backgroundColor: 'white',
        borderRadius: '50%',
        transition: '.4s',
      }}
	/>
  </label>
);

const options = [
  { key: 'Account', label: 'Account', icon: User },
  { key: 'Preferences', label: 'Preferences', icon: SettingsIcon },
  { key: 'Personalization', label: 'Personalization', icon: Palette },
  { key: 'Notification', label: 'Notifications', icon: Bell },
  { key: 'Upgrade Plans', label: 'Upgrade Plans', icon: Crown },
  { key: 'Help', label: 'Help & Support', icon: HelpCircle }
];

const fixedHelps = {
  Account: 'Manage your sign-in, username, email, and account security settings here.',
  Preferences: 'Choose what types of content you want to see.',
  Personalization: 'Customize AI features and your personal data to enhance your experience.',
  Notification: 'Manage email and push notification preferences.',
};

export default function Settings() {
  const [selectedOption, setSelectedOption] = useState('Account');
  const [toast, setToast] = useState(null);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.selectedOption) {
      setSelectedOption(location.state.selectedOption);
    }
  }, [location.state]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  const sidebarStyle = {
    background: isDarkMode 
      ? 'linear-gradient(145deg, #0f172a 0%, #1e293b 50%, #334155 100%)'
      : 'linear-gradient(145deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)',
    padding: '2rem',
    width: '320px',
    color: isDarkMode ? '#e2e8f0' : '#1e293b',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: "'Inter', 'Segoe UI', sans-serif",
    borderRight: isDarkMode ? '1px solid rgba(255,255,255,0.15)' : '1px solid rgba(0,0,0,0.1)',
    backdropFilter: 'blur(20px)',
    position: 'relative',
    overflow: 'hidden'
  };

  const mainContentStyle = {
    padding: '3rem',
    flex: 1,
    color: isDarkMode ? 'white' : '#1e293b',
    overflowY: 'auto',
    background: isDarkMode 
      ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #334155 100%)'
      : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 40%, #cbd5e1 100%)',
    position: 'relative',
    backgroundImage: isDarkMode ? `
      radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.05) 0%, transparent 50%)
    ` : `
      radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.05) 0%, transparent 50%),
      radial-gradient(circle at 40% 40%, rgba(16, 185, 129, 0.03) 0%, transparent 50%)
    `
  };

  const optionButtonStyle = (isActive) => ({
    width: '100%',
    marginBottom: 6,
    padding: '14px 20px',
    borderRadius: 8,
    backgroundColor: isActive ? 'var(--accent-color, #2563eb)' : 'transparent',
    color: isActive ? 'white' : (isDarkMode ? '#a1a1aa' : '#64748b'),
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'left',
    position: 'relative',
  });

  const actionButtonStyle = {
    backgroundColor: 'var(--accent-color, #2563eb)',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    margin: '12px 8px 0 0',
    borderRadius: 8,
    cursor: 'pointer',
    fontWeight: 600,
    fontSize: 16,
  };

  const helpTextStyle = {
    marginTop: 20,
    fontStyle: 'italic',
    color: isDarkMode ? '#a1a1aa' : '#64748b',
  };

  const AccountPanel = () => {
    const username = '';
    const email = '';

    return (
      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem', color: isDarkMode ? 'white' : '#1e293b' }}>Account</h2>
        <p style={{ ...helpTextStyle, marginTop: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}>{fixedHelps.Account}</p>
        
        <div style={{ 
          background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)', 
          padding: '1.5rem', 
          borderRadius: '12px', 
          border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
          marginBottom: '2rem'
        }}>
          <div style={{ marginBottom: '1rem' }}>
            <span style={{ color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem' }}>Username</span>
            <p style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1rem', margin: '0.25rem 0 0 0', fontWeight: '500' }}>
              {username || 'Not signed in'}
            </p>
          </div>
          <div>
            <span style={{ color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem' }}>Email</span>
            <p style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1rem', margin: '0.25rem 0 0 0', fontWeight: '500' }}>
              {email || 'Not signed in'}
            </p>
          </div>
        </div>

        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Authentication</h3>
          <button 
            style={{
              ...actionButtonStyle,
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              padding: '14px 28px',
              fontSize: '0.95rem',
              borderRadius: '10px',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)',
              transition: 'all 0.3s ease'
            }} 
            onClick={() => showToast('Redirecting to sign in...')}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Sign In / Register
          </button>
        </div>

        <div>
          <h3 style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Account Management</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button 
              style={{
                ...actionButtonStyle,
                background: isDarkMode ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)',
                border: isDarkMode ? '1px solid rgba(255,255,255,0.2)' : '1px solid rgba(0,0,0,0.1)',
                color: isDarkMode ? 'white' : '#1e293b',
                padding: '12px 24px',
                borderRadius: '10px',
                margin: 0
              }} 
              onClick={() => showToast('Signed out successfully')}
            >
              Sign Out
            </button>
            <button
              style={{
                ...actionButtonStyle,
                background: 'linear-gradient(135deg, #dc2626 0%, #991b1b 100%)',
                padding: '12px 24px',
                borderRadius: '10px',
                boxShadow: '0 4px 12px rgba(220, 38, 38, 0.3)',
                margin: 0
              }}
              onClick={() => {
                if (window.confirm('Deleted account cannot be recovered. Proceed?')) {
                  showToast('Account deleted successfully', 'error');
                }
              }}
            >
              Delete Account
            </button>
          </div>
        </div>
      </section>
    );
  };

  const PreferencesPanel = () => {
    const [news, setNews] = useState(true);
    const [researchPapers, setResearchPapers] = useState(false);
    const [ebooks, setEbooks] = useState(false);
    const [blogs, setBlogs] = useState(true);
    const [whitepapers, setWhitepapers] = useState(false);
    const [tutorials, setTutorials] = useState(true);
    const [documentation, setDocumentation] = useState(true);
    const [casestudies, setCaseStudies] = useState(false);
    const [reports, setReports] = useState(false);

    const preferenceStyle = {
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: '12px 0',
      borderBottom: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
      fontSize: '0.95rem',
      color: isDarkMode ? 'white' : '#1e293b'
    };

    return (
      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem', color: isDarkMode ? 'white' : '#1e293b' }}>Preferences</h2>
        <p style={{ ...helpTextStyle, marginTop: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}>{fixedHelps.Preferences}</p>
        
        <div style={{ background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)', padding: '1.5rem', borderRadius: '12px', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Content Types</h3>
          
          <label style={preferenceStyle}>
            <ToggleSwitch checked={news} onChange={() => setNews(!news)} />
            <span>News Articles</span>
          </label>
          
          <label style={preferenceStyle}>
            <ToggleSwitch checked={blogs} onChange={() => setBlogs(!blogs)} />
            <span>Blog Posts</span>
          </label>
          
          <label style={preferenceStyle}>
            <ToggleSwitch checked={researchPapers} onChange={() => setResearchPapers(!researchPapers)} />
            <span>Research Papers</span>
          </label>
          
          <label style={preferenceStyle}>
            <ToggleSwitch checked={whitepapers} onChange={() => setWhitepapers(!whitepapers)} />
            <span>Whitepapers</span>
          </label>
          
          <label style={preferenceStyle}>
            <ToggleSwitch checked={ebooks} onChange={() => setEbooks(!ebooks)} />
            <span>eBooks</span>
          </label>
          
          <label style={preferenceStyle}>
            <ToggleSwitch checked={tutorials} onChange={() => setTutorials(!tutorials)} />
            <span>Tutorials & Guides</span>
          </label>
          
          <label style={preferenceStyle}>
            <ToggleSwitch checked={documentation} onChange={() => setDocumentation(!documentation)} />
            <span>Technical Documentation</span>
          </label>
          
          <label style={preferenceStyle}>
            <ToggleSwitch checked={casestudies} onChange={() => setCaseStudies(!casestudies)} />
            <span>Case Studies</span>
          </label>
          
          <label style={{ ...preferenceStyle, borderBottom: 'none' }}>
            <ToggleSwitch checked={reports} onChange={() => setReports(!reports)} />
            <span>Industry Reports</span>
          </label>
        </div>
      </section>
    );
  };

  const PersonalizationPanel = () => {
    const inputStyle = {
      padding: '12px 16px',
      borderRadius: '8px',
      border: '1px solid rgba(255,255,255,0.2)',
      background: 'rgba(255,255,255,0.05)',
      color: 'white',
      fontSize: '0.95rem',
      width: '100%',
      maxWidth: '300px',
      outline: 'none',
      transition: 'all 0.3s ease'
    };

    const toggleStyle = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
      fontSize: '0.95rem',
      color: isDarkMode ? 'white' : '#1e293b'
    };

    const [voiceAssistant, setVoiceAssistant] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [autoSave, setAutoSave] = useState(true);
    const [smartSuggestions, setSmartSuggestions] = useState(true);
    const [nickname, setNickname] = useState('');
    const [occupation, setOccupation] = useState('');
    const [company, setCompany] = useState('');

    return (
      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem', color: isDarkMode ? 'white' : '#1e293b' }}>Personalization</h2>
        <p style={{ ...helpTextStyle, marginTop: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}>
          Customize AI features and your personal data to enhance your experience.
        </p>
        
        <div style={{ background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)', padding: '1.5rem', borderRadius: '12px', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)', marginBottom: '1.5rem' }}>
          <h3 style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>AI Features</h3>
          
          <label style={toggleStyle}>
            <span>Voice Assistant</span>
            <ToggleSwitch checked={voiceAssistant} onChange={() => setVoiceAssistant(!voiceAssistant)} />
          </label>
          
          <label style={toggleStyle}>
            <span>Smart Suggestions</span>
            <ToggleSwitch checked={smartSuggestions} onChange={() => setSmartSuggestions(!smartSuggestions)} />
          </label>
          
          <label style={toggleStyle}>
            <span>Auto-Save Documents</span>
            <ToggleSwitch checked={autoSave} onChange={() => setAutoSave(!autoSave)} />
          </label>
          
          <label style={{ ...toggleStyle, borderBottom: 'none' }}>
            <span>Dark Mode</span>
            <ToggleSwitch checked={isDarkMode} onChange={() => setIsDarkMode(!isDarkMode)} />
          </label>
        </div>

        <div style={{ background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)', padding: '1.5rem', borderRadius: '12px', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Personal Information</h3>
          
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Nickname</label>
            <input
              style={inputStyle}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="Enter your preferred name"
              onFocus={(e) => e.target.style.borderColor = 'rgba(59, 130, 246, 0.5)'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Occupation</label>
            <input
              style={inputStyle}
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              placeholder="Enter your job title"
              onFocus={(e) => e.target.style.borderColor = 'rgba(59, 130, 246, 0.5)'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
            />
          </div>

          <div>
            <label style={{ display: 'block', color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Company</label>
            <input
              style={inputStyle}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Enter your company name"
              onFocus={(e) => e.target.style.borderColor = 'rgba(59, 130, 246, 0.5)'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.2)'}
            />
          </div>
        </div>
      </section>
    );
  };

  const NotificationPanel = () => {
    const [emailNotif, setEmailNotif] = useState(true);
    const [pushNotif, setPushNotif] = useState(false);
    const [smsNotif, setSmsNotif] = useState(false);
    const [weeklyDigest, setWeeklyDigest] = useState(true);
    const [securityAlerts, setSecurityAlerts] = useState(true);
    const [marketingEmails, setMarketingEmails] = useState(false);

    const notificationStyle = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '12px 0',
      borderBottom: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
      fontSize: '0.95rem',
      color: isDarkMode ? 'white' : '#1e293b'
    };

    return (
      <section>
        <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem', color: isDarkMode ? 'white' : '#1e293b' }}>Notifications</h2>
        <p style={{ ...helpTextStyle, marginTop: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}>{fixedHelps.Notification}</p>
        
        <div style={{ background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)', padding: '1.5rem', borderRadius: '12px', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)', marginBottom: '1.5rem' }}>
          <h3 style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Communication Preferences</h3>
          
          <label style={notificationStyle}>
            <span>Email Notifications</span>
            <ToggleSwitch checked={emailNotif} onChange={() => setEmailNotif(!emailNotif)} />
          </label>
          
          <label style={notificationStyle}>
            <span>Push Notifications</span>
            <ToggleSwitch checked={pushNotif} onChange={() => setPushNotif(!pushNotif)} />
          </label>
          
          <label style={{ ...notificationStyle, borderBottom: 'none' }}>
            <span>SMS Notifications</span>
            <ToggleSwitch checked={smsNotif} onChange={() => setSmsNotif(!smsNotif)} />
          </label>
        </div>

        <div style={{ background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)', padding: '1.5rem', borderRadius: '12px', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)' }}>
          <h3 style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Content & Updates</h3>
          
          <label style={notificationStyle}>
            <span>Weekly Digest</span>
            <ToggleSwitch checked={weeklyDigest} onChange={() => setWeeklyDigest(!weeklyDigest)} />
          </label>
          
          <label style={notificationStyle}>
            <span>Security Alerts</span>
            <ToggleSwitch checked={securityAlerts} onChange={() => setSecurityAlerts(!securityAlerts)} />
          </label>
          
          <label style={{ ...notificationStyle, borderBottom: 'none' }}>
            <span>Marketing Emails</span>
            <ToggleSwitch checked={marketingEmails} onChange={() => setMarketingEmails(!marketingEmails)} />
          </label>
        </div>
      </section>
    );
  };

  const UpgradePlansPanel = () => (
    <section>
      <h2>Upgrade Plans</h2>
      <Plans />
    </section>
  );

  const HelpPanel = () => (
    <section>
      <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem', color: isDarkMode ? 'white' : '#1e293b' }}>Help & Support</h2>
      <p style={{ ...helpTextStyle, marginTop: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', lineHeight: '1.5' }}>
        Need assistance? We're here to help you get the most out of DocSense.
      </p>
      
      <div style={{ background: isDarkMode ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.02)', padding: '1.5rem', borderRadius: '12px', border: isDarkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)' }}>
        <h3 style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Contact Information</h3>
        
        <div style={{ marginBottom: '1rem' }}>
          <span style={{ color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem' }}>Email Support</span>
          <p style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1rem', margin: '0.25rem 0 0 0', fontWeight: '500' }}>
            support@DocSense.ai
          </p>
        </div>
        
        <div>
          <span style={{ color: isDarkMode ? '#94a3b8' : '#64748b', fontSize: '0.9rem' }}>Phone Support</span>
          <p style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1rem', margin: '0.25rem 0 0 0', fontWeight: '500' }}>
            +91 98765 43210
          </p>
        </div>
      </div>
    </section>
  );

  const renderContent = () => {
    switch (selectedOption) {
      case 'Account':
        return <AccountPanel />;
      case 'Preferences':
        return <PreferencesPanel />;
      case 'Personalization':
        return <PersonalizationPanel />;
      case 'Notification':
        return <NotificationPanel />;
      case 'Upgrade Plans':
        return <UpgradePlansPanel />;
      case 'Help':
        return <HelpPanel />;
    }
  };

  return (
    <>
      <div style={{ 
        display: 'flex', 
        minHeight: '100vh', 
        background: isDarkMode 
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 40%, #334155 100%)'
          : 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 40%, #cbd5e1 100%)',
        backgroundAttachment: 'fixed'
      }}>
        <nav style={sidebarStyle}>
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: isDarkMode ? `
              radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.08) 0%, transparent 40%),
              radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.06) 0%, transparent 40%)
            ` : `
              radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.04) 0%, transparent 40%),
              radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.03) 0%, transparent 40%)
            `,
            pointerEvents: 'none'
          }} />
          <button
            onClick={() => navigate('/')}
            style={{
              width: '100%',
              marginBottom: '1rem',
              padding: '0.75rem 1rem',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: 'white',
              border: 'none',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '0.9rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <Home size={16} />
            Go to Home
          </button>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <h1 style={{ color: isDarkMode ? 'white' : '#1e293b', fontSize: '1.5rem', fontWeight: '700', margin: '0 0 0.5rem 0' }}>Settings</h1>
            <p style={{ color: isDarkMode ? 'rgba(255,255,255,0.6)' : 'rgba(30,41,59,0.6)', fontSize: '0.9rem', margin: 0 }}>Manage your account and preferences</p>
          </div>

          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {options.map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.key}
                  style={{
                    ...optionButtonStyle(opt.key === selectedOption),
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem 1.5rem',
                    borderRadius: '12px',
                    transition: 'all 0.3s ease'
                  }}
                  title={'Open ' + opt.label + ' Settings'}
                  onClick={() => setSelectedOption(opt.key)}
                  onMouseEnter={(e) => {
                    if (opt.key !== selectedOption) {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (opt.key !== selectedOption) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }
                  }}
                >
                  <Icon size={20} />
                  {opt.label}
                </button>
              );
            })}
          </div>
        </nav>
        <main style={mainContentStyle}>{renderContent()}</main>
      </div>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </>
  );
}