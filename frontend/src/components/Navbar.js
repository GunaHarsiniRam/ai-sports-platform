import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../utils/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          🏆 <span style={styles.logoText}>SAI Talent Assessment</span>
        </Link>

        <div style={styles.links}>
          {user ? (
            <>
              <Link to="/dashboard" style={{ ...styles.link, ...(isActive('/dashboard') ? styles.activeLink : {}) }}>
                📊 Dashboard
              </Link>
              {user.role === 'admin' && (
                <Link to="/admin" style={{ ...styles.link, ...(isActive('/admin') ? styles.activeLink : {}) }}>
                  🛡️ Admin
                </Link>
              )}
              <div style={styles.userInfo}>
                <span style={styles.userAvatar}>{user.profile?.gender === 'female' ? '👩' : '👨'}</span>
                <span style={styles.userName}>{user.name}</span>
                <span style={styles.userRole}>{user.role}</span>
              </div>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/" style={{ ...styles.link, ...(isActive('/') ? styles.activeLink : {}) }}>Home</Link>
              <Link to="/login" style={styles.loginBtn}>🔐 Login</Link>
              <Link to="/register" style={styles.registerBtn}>🚀 Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: { backgroundColor: '#1e3a8a', padding: '0.75rem 0', boxShadow: '0 2px 8px rgba(0,0,0,0.2)', position: 'sticky', top: 0, zIndex: 100 },
  container: { maxWidth: '1200px', margin: '0 auto', padding: '0 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  logo: { color: 'white', fontSize: '1.25rem', fontWeight: '800', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' },
  logoText: { fontSize: '1.1rem' },
  links: { display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' },
  link: { color: '#93c5fd', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '600', padding: '0.4rem 0.75rem', borderRadius: '6px', transition: 'all 0.2s' },
  activeLink: { color: 'white', backgroundColor: 'rgba(255,255,255,0.15)' },
  userInfo: { display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255,255,255,0.1)', padding: '0.4rem 0.75rem', borderRadius: '20px' },
  userAvatar: { fontSize: '1.2rem' },
  userName: { color: 'white', fontSize: '0.9rem', fontWeight: '600' },
  userRole: { color: '#93c5fd', fontSize: '0.75rem', textTransform: 'capitalize', backgroundColor: 'rgba(255,255,255,0.1)', padding: '0.1rem 0.4rem', borderRadius: '10px' },
  logoutBtn: { backgroundColor: '#dc2626', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: '600' },
  loginBtn: { color: '#93c5fd', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '600', padding: '0.4rem 0.75rem', borderRadius: '6px' },
  registerBtn: { backgroundColor: '#10b981', color: 'white', textDecoration: 'none', fontSize: '0.95rem', fontWeight: '700', padding: '0.5rem 1rem', borderRadius: '6px' }
};

export default Navbar;
