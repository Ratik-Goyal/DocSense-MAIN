import { useState, useEffect, useRef } from "react";
import { User, Phone, Mail, Crown, Edit, Save, X, MapPin, Calendar, FileText, MessageSquare, Settings, Shield, Home } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const [profile, setProfile] = useState({
    username: "John Doe",
    email: "john.doe@example.com",
    phone: "+1 (555) 123-4567",
    bio: "AI enthusiast and document management specialist. Love exploring new technologies.",
    location: "San Francisco, CA",
    joinDate: "January 2024",
    subscription: "Premium",
    profilePicture: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    stats: {
      documentsUploaded: 47,
      questionsAsked: 234,
      hoursUsed: 89
    },
    preferences: {
      notifications: true,
      darkMode: false,
      language: "English"
    }
  });

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleProfilePictureChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setProfile(prev => ({
          ...prev,
          profilePicture: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea, #764ba2)',
      padding: '2rem',
      fontFamily: '"Poppins", sans-serif'
    }}>
      <div style={{
        maxWidth: '1000px',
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
          <div style={{
            display: 'flex',
            gap: '1rem'
          }}>
            <Link
              to="/settings"
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem 1rem',
                background: '#f8f9fa',
                border: '1px solid #dee2e6',
                borderRadius: '8px',
                color: '#495057',
                cursor: 'pointer',
                textDecoration: 'none'
              }}
            >
              <Settings size={16} style={{marginRight: '0.5rem'}} />
              Settings
            </Link>
            <button style={{
              display: 'flex',
              alignItems: 'center',
              padding: '0.5rem 1rem',
              background: '#f8f9fa',
              border: '1px solid #dee2e6',
              borderRadius: '8px',
              color: '#495057',
              cursor: 'pointer'
            }}>
              <Shield size={16} style={{marginRight: '0.5rem'}} />
              Privacy
            </button>
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          marginBottom: '3rem',
          borderBottom: '2px solid #f0f0f0',
          paddingBottom: '2rem'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            color: '#333',
            marginBottom: '0.5rem'
          }}>
            My Profile
          </h1>
          <p style={{color: '#666', fontSize: '1.1rem'}}>
            Manage your account settings and preferences
          </p>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '3rem'
        }}>
          <div style={{
            position: 'relative',
            width: '150px',
            height: '150px'
          }}>
            <img
              src={profile.profilePicture}
              alt="Profile"
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '5px solid #667eea',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
              }}
            />
            {isEditing && (
              <>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    position: 'absolute',
                    bottom: '10px',
                    right: '10px',
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    background: '#667eea',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
                  }}
                >
                  <Edit size={18} />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleProfilePictureChange}
                  style={{ display: 'none' }}
                />
              </>
            )}
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.5rem',
          marginBottom: '3rem'
        }}>
          <div style={{
            padding: '1.5rem',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '15px',
            color: 'white',
            textAlign: 'center'
          }}>
            <FileText size={32} style={{margin: '0 auto 1rem'}} />
            <div style={{fontSize: '2rem', fontWeight: '700'}}>{profile.stats.documentsUploaded}</div>
            <div style={{fontSize: '0.9rem', opacity: 0.9}}>Documents Uploaded</div>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'linear-gradient(135deg, #f093fb, #f5576c)',
            borderRadius: '15px',
            color: 'white',
            textAlign: 'center'
          }}>
            <MessageSquare size={32} style={{margin: '0 auto 1rem'}} />
            <div style={{fontSize: '2rem', fontWeight: '700'}}>{profile.stats.questionsAsked}</div>
            <div style={{fontSize: '0.9rem', opacity: 0.9}}>Questions Asked</div>
          </div>
          <div style={{
            padding: '1.5rem',
            background: 'linear-gradient(135deg, #4facfe, #00f2fe)',
            borderRadius: '15px',
            color: 'white',
            textAlign: 'center'
          }}>
            <Calendar size={32} style={{margin: '0 auto 1rem'}} />
            <div style={{fontSize: '2rem', fontWeight: '700'}}>{profile.stats.hoursUsed}h</div>
            <div style={{fontSize: '0.9rem', opacity: 0.9}}>Hours Used</div>
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
          gap: '2rem',
          marginBottom: '3rem'
        }}>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.5rem',
            background: '#f8f9fa',
            borderRadius: '15px',
            border: '2px solid #e9ecef'
          }}>
            <User style={{
              width: '24px',
              height: '24px',
              color: '#667eea',
              marginRight: '1rem'
            }} />
            <div style={{flex: 1}}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                color: '#666',
                marginBottom: '0.5rem',
                fontWeight: '600'
              }}>
                Username
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.username}
                  onChange={(e) => setProfile({...profile, username: e.target.value})}
                  style={{
                    width: '100%',
                    border: 'none',
                    background: 'transparent',
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    outline: 'none'
                  }}
                />
              ) : (
                <div style={{fontSize: '1.1rem', fontWeight: '500', color: '#333'}}>
                  {profile.username}
                </div>
              )}
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.5rem',
            background: '#f8f9fa',
            borderRadius: '15px',
            border: '2px solid #e9ecef'
          }}>
            <Mail style={{
              width: '24px',
              height: '24px',
              color: '#667eea',
              marginRight: '1rem'
            }} />
            <div style={{flex: 1}}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                color: '#666',
                marginBottom: '0.5rem',
                fontWeight: '600'
              }}>
                Email Address
              </label>
              {isEditing ? (
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  style={{
                    width: '100%',
                    border: 'none',
                    background: 'transparent',
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    outline: 'none'
                  }}
                />
              ) : (
                <div style={{fontSize: '1.1rem', fontWeight: '500', color: '#333'}}>
                  {profile.email}
                </div>
              )}
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.5rem',
            background: '#f8f9fa',
            borderRadius: '15px',
            border: '2px solid #e9ecef'
          }}>
            <Phone style={{
              width: '24px',
              height: '24px',
              color: '#667eea',
              marginRight: '1rem'
            }} />
            <div style={{flex: 1}}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                color: '#666',
                marginBottom: '0.5rem',
                fontWeight: '600'
              }}>
                Phone Number
              </label>
              {isEditing ? (
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({...profile, phone: e.target.value})}
                  style={{
                    width: '100%',
                    border: 'none',
                    background: 'transparent',
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    outline: 'none'
                  }}
                />
              ) : (
                <div style={{fontSize: '1.1rem', fontWeight: '500', color: '#333'}}>
                  {profile.phone}
                </div>
              )}
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            padding: '1.5rem',
            background: '#f8f9fa',
            borderRadius: '15px',
            border: '2px solid #e9ecef',
            gridColumn: 'span 2'
          }}>
            <User style={{
              width: '24px',
              height: '24px',
              color: '#667eea',
              marginRight: '1rem',
              marginTop: '0.5rem'
            }} />
            <div style={{flex: 1}}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                color: '#666',
                marginBottom: '0.5rem',
                fontWeight: '600'
              }}>
                Bio
              </label>
              {isEditing ? (
                <textarea
                  value={profile.bio}
                  onChange={(e) => setProfile({...profile, bio: e.target.value})}
                  style={{
                    width: '100%',
                    border: 'none',
                    background: 'transparent',
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    outline: 'none',
                    resize: 'vertical',
                    minHeight: '80px'
                  }}
                />
              ) : (
                <div style={{fontSize: '1.1rem', fontWeight: '500', color: '#333', lineHeight: 1.6}}>
                  {profile.bio}
                </div>
              )}
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.5rem',
            background: '#f8f9fa',
            borderRadius: '15px',
            border: '2px solid #e9ecef'
          }}>
            <MapPin style={{
              width: '24px',
              height: '24px',
              color: '#667eea',
              marginRight: '1rem'
            }} />
            <div style={{flex: 1}}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                color: '#666',
                marginBottom: '0.5rem',
                fontWeight: '600'
              }}>
                Location
              </label>
              {isEditing ? (
                <input
                  type="text"
                  value={profile.location}
                  onChange={(e) => setProfile({...profile, location: e.target.value})}
                  style={{
                    width: '100%',
                    border: 'none',
                    background: 'transparent',
                    fontSize: '1.1rem',
                    fontWeight: '500',
                    outline: 'none'
                  }}
                />
              ) : (
                <div style={{fontSize: '1.1rem', fontWeight: '500', color: '#333'}}>
                  {profile.location}
                </div>
              )}
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.5rem',
            background: '#f8f9fa',
            borderRadius: '15px',
            border: '2px solid #e9ecef'
          }}>
            <Calendar style={{
              width: '24px',
              height: '24px',
              color: '#667eea',
              marginRight: '1rem'
            }} />
            <div style={{flex: 1}}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                color: '#666',
                marginBottom: '0.5rem',
                fontWeight: '600'
              }}>
                Member Since
              </label>
              <div style={{fontSize: '1.1rem', fontWeight: '500', color: '#333'}}>
                {profile.joinDate}
              </div>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            padding: '1.5rem',
            background: 'linear-gradient(135deg, #ffd700, #ffed4e)',
            borderRadius: '15px',
            border: '2px solid #ffd700',
            gridColumn: 'span 2'
          }}>
            <Crown style={{
              width: '24px',
              height: '24px',
              color: '#b8860b',
              marginRight: '1rem'
            }} />
            <div style={{flex: 1}}>
              <label style={{
                display: 'block',
                fontSize: '0.9rem',
                color: '#b8860b',
                marginBottom: '0.5rem',
                fontWeight: '600'
              }}>
                Current Subscription
              </label>
              <div style={{
                fontSize: '1.1rem',
                fontWeight: '700',
                color: '#b8860b'
              }}>
                {profile.subscription} Plan
              </div>
            </div>
            <button 
              onClick={() => navigate('/settings', { state: { selectedOption: 'Upgrade Plans' } })}
              style={{
                padding: '0.5rem 1rem',
                background: '#b8860b',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer'
              }}
            >
              Upgrade
            </button>
          </div>
        </div>

        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center'
        }}>
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '1rem 2rem',
                  background: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(40,167,69,0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(40,167,69,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(40,167,69,0.3)';
                }}
              >
                <Save style={{marginRight: '0.5rem'}} size={20} />
                Save Changes
              </button>
              <button
                onClick={() => setIsEditing(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '1rem 2rem',
                  background: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '12px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 4px 15px rgba(220,53,69,0.3)',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 8px 25px rgba(220,53,69,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 4px 15px rgba(220,53,69,0.3)';
                }}
              >
                <X style={{marginRight: '0.5rem'}} size={20} />
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '1rem 2rem',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(102,126,234,0.3)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 8px 25px rgba(102,126,234,0.4)';
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 15px rgba(102,126,234,0.3)';
              }}
            >
              <Edit style={{marginRight: '0.5rem'}} size={20} />
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  );
}