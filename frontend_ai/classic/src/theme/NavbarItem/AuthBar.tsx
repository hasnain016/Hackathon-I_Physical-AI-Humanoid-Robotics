import React, { useState, useEffect } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

interface User {
  id: string;
  email: string;
  name?: string;
  image?: string;
  softwareBackground?: string;
  hardwareBackground?: string;
}

const AuthBarBrowser = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check session status from cookies by calling our API
    const checkSession = async () => {
      try {
        const response = await fetch('/api/auth/session');
        const data = await response.json();

        if (data.isLoggedIn && data.user) {
          setIsLoggedIn(true);
          setUser(data.user);
        } else {
          setIsLoggedIn(false);
          setUser(null);
        }
      } catch (error) {
        console.error('Error checking session:', error);
        // In case of error, assume user is not logged in
        setIsLoggedIn(false);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const handleLogout = async () => {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'POST',
      });

      if (response.ok) {
        setIsLoggedIn(false);
        setUser(null);
        // Reload the page to update the navbar state
        window.location.reload();
      }
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  if (loading) {
    return (
      <div className="navbar__item">
        <span>Loading...</span>
      </div>
    );
  }

  return (
    <div className="navbar__item">
      {isLoggedIn && user ? (
        // User is logged in - show avatar and logout
        <div className="dropdown dropdown--right dropdown--navbar">
          <div className="navbar__link dropdown__link dropdown__right">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name || user.email}
                className="avatar__photo avatar__photo--sm"
                style={{ width: '24px', height: '24px', borderRadius: '50%', marginRight: '8px' }}
              />
            ) : (
              <div
                className="avatar__photo avatar__photo--sm"
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  marginRight: '8px'
                }}
              >
                {user.name?.charAt(0).toUpperCase() || user.email.charAt(0).toUpperCase()}
              </div>
            )}
            <span>{user.name || user.email.split('@')[0]}</span>
          </div>
          <ul className="dropdown__menu">
            <li>
              <a className="dropdown__link" href="#" onClick={(e) => {
                e.preventDefault();
                handleLogout();
              }}>
                Logout
              </a>
            </li>
          </ul>
        </div>
      ) : (
        // User is not logged in - show login/signup links
        <div className="navbar__item">
          <div className="button-group button-group--block">
            <a
              href="/login"
              className="button button--secondary button--sm"
              style={{ marginRight: '8px' }}
            >
              Sign in
            </a>
            <a
              href="/signup"
              className="button button--primary button--sm"
            >
              Sign up
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

const AuthBar = () => {
  return (
    <BrowserOnly>
      {() => <AuthBarBrowser />}
    </BrowserOnly>
  );
};

export default AuthBar;