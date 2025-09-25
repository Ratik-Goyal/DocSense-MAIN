import { Routes, Route, useLocation } from 'react-router-dom';
import MainNavbar from './components/MainNavbar';
import LaunchPage from './pages/LaunchPage';
import Landing from './pages/Landing';
import Plans from './pages/Plans';
import Settings from './src/Settings';
import AboutPage from './pages/AboutPage';
import ChatPage from './pages/ChatPage';
import FAQPage from './pages/FAQPage';
import PrivacyPage from './pages/PrivacyPage';
import ProfilePage from './pages/ProfilePage';
import TermsPage from './pages/TermsPage';

function App() {
  const location = useLocation();
  const hideNavbar = location.pathname === '/settings';

  return (
    <>
      {!hideNavbar && <MainNavbar />}
      <div style={{ paddingTop: hideNavbar ? '0' : '80px' }}>
        <Routes>
          <Route path="/" element={<LaunchPage />} />
          <Route path="/launch" element={<LaunchPage />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/plans" element={<Plans />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/terms" element={<TermsPage />} />
        </Routes>
      </div>
    </>
  );
}
export default App;