
import React, { useState } from 'react';
import Plans from '../pages/Plans';
import './SettingsAnimations.css';

// Slide toggle switch component
const ToggleSwitch = ({ checked, onChange }: { checked: boolean; onChange: () => void }) => (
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

const HelpPanel = () => (
  <section style={{ fontStyle: 'italic', color: '#a1a1aa' }}>
    <h2>Help</h2>
    <p>Need assistance? I'm here to help.</p>
  </section>
);

const options = ['Account', 'Preferences', 'Personalization', 'Notification', 'Upgrade Plans', 'Help'] as const;

const fixedHelps: Record<string, string> = {
  Account: 'Manage your sign-in, username, email, and account security settings here.',
  Preferences: 'Choose what types of content you want to see.',
  Personalization: 'Customize AI features and your personal data to enhance your experience.',
  Notification: 'Manage email and push notification preferences.',
};

export default function Settings() {
  const [selectedOption, setSelectedOption] = useState<(typeof options)[number]>('Account');

  const sidebarStyle: React.CSSProperties = {
    backgroundColor: '#1e293b',
    padding: 20,
    width: 260,
    color: '#94a3b8',
    display: 'flex',
    flexDirection: 'column',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const mainContentStyle: React.CSSProperties = {
    padding: 30,
    flex: 1,
    color: 'white',
    overflowY: 'auto',
    backgroundColor: '#0f172a',
    borderRadius: 12,
  };

  const optionButtonStyle = (isActive: boolean): React.CSSProperties => ({
    width: '100%',
    marginBottom: 6,
    padding: '14px 20px',
    borderRadius: 8,
    backgroundColor: isActive ? 'var(--accent-color, #2563eb)' : 'transparent',
    color: isActive ? 'white' : '#a1a1aa',
    border: 'none',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'left',
    position: 'relative',
  });

  const actionButtonStyle: React.CSSProperties = {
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

  const helpTextStyle: React.CSSProperties = {
    marginTop: 20,
    fontStyle: 'italic',
    color: '#a1a1aa',
  };

  const AccountPanel = () => {
    const username = '';
    const email = '';

    return (
      <section>
        <h2>Account</h2>
        <p style={helpTextStyle}>{fixedHelps.Account}</p>
        <p>
          <strong>Username:</strong> {username || '(not set)'}
        </p>
        <p>
          <strong>Email:</strong> {email || '(not set)'}
        </p>
        <button style={actionButtonStyle} onClick={() => alert('Sign out clicked')}>
          Sign out of all sessions
        </button>
        <button
          style={{ ...actionButtonStyle, backgroundColor: '#dc2626', marginLeft: 10 }}
          onClick={() => {
            if (window.confirm('Deleted account cannot be recovered. Proceed?')) {
              alert('Account deleted');
            }
          }}
        >
          Permanently Delete Account
        </button>
        <div style={{ marginTop: 20 }}>
          <button style={actionButtonStyle} onClick={() => alert('Sign in/Register clicked')}>
            Sign In / Register
          </button>
        </div>
      </section>
    );
  };

  const PreferencesPanel = () => {
    const [news, setNews] = useState(true);
    const [researchPapers, setResearchPapers] = useState(false);
    const [ebooks, setEbooks] = useState(false);

    return (
      <section>
        <h2>Preferences</h2>
        <p style={helpTextStyle}>{fixedHelps.Preferences}</p>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ToggleSwitch checked={news} onChange={() => setNews(!news)} /> News Articles
        </label>
        <br />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ToggleSwitch checked={researchPapers} onChange={() => setResearchPapers(!researchPapers)} /> Research Papers
        </label>
        <br />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ToggleSwitch checked={ebooks} onChange={() => setEbooks(!ebooks)} /> eBooks
        </label>
      </section>
    );
  };

  const PersonalizationPanel = () => {
    const inputStyle: React.CSSProperties = {
      marginTop: 8,
      marginBottom: 24,
      padding: '8px 12px',
      borderRadius: 6,
      border: '1.5px solid #ccc',
      boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.1)',
      fontSize: 15,
      width: '250px',
    };

    const [voiceAssistant, setVoiceAssistant] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [nickname, setNickname] = useState('');
    const [occupation, setOccupation] = useState('');

    return (
      <section>
        <h2>Personalization</h2>
        <p style={{ marginBottom: 15, fontStyle: 'italic', color: '#a1a1aa' }}>
          Customize AI features and your personal data to enhance your experience.
        </p>
        
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          Voice Assistant: <ToggleSwitch checked={voiceAssistant} onChange={() => setVoiceAssistant(!voiceAssistant)} />
        </label>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          Dark Mode: <ToggleSwitch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
        </label>
        
        <label>
          Nickname:{' '}
          <input
            style={inputStyle}
            value={nickname}
            onChange={(e) => setNickname(e.target.value)}
            placeholder="Enter nickname"
          />
        </label>

        <br />

        <label>
          Occupation:{' '}
          <input
            style={inputStyle}
            value={occupation}
            onChange={(e) => setOccupation(e.target.value)}
            placeholder="Enter occupation"
          />
        </label>
      </section>
    );
  };

  const NotificationPanel = () => {
    const [emailNotif, setEmailNotif] = useState(true);
    const [pushNotif, setPushNotif] = useState(false);

    return (
      <section>
        <h2>Notification</h2>
        <p style={helpTextStyle}>{fixedHelps.Notification}</p>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          Email Notifications: <ToggleSwitch checked={emailNotif} onChange={() => setEmailNotif(!emailNotif)} />
        </label>
        <br />
        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          Push Notifications: <ToggleSwitch checked={pushNotif} onChange={() => setPushNotif(!pushNotif)} />
        </label>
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
    <section style={{ fontStyle: 'italic', color: '#a1a1aa' }}>
      <h2>Help</h2>
  <p>Need assistance? I'm here to help.</p>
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
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0f172a' }}>
      <nav style={sidebarStyle}>
        {options.map((opt) => (
          <button
            key={opt}
            style={optionButtonStyle(opt === selectedOption)}
            title={'Open ' + opt + ' Settings'}
            onClick={() => setSelectedOption(opt)}
          >
            {opt}
          </button>
        ))}
      </nav>
      <main style={mainContentStyle}>{renderContent()}</main>
    </div>
  );
}
