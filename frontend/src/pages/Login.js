import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import { AuthContext } from '../utils/AuthContext';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const response = await authService.login(formData);
      const { token, ...userData } = response.data;
      login(userData, token);
      navigate(userData.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillCredentials = (type) => {
    if (type === 'athlete') setFormData({ email: 'rahul.kumar@example.com', password: 'athlete123' });
    if (type === 'admin') setFormData({ email: 'admin@sai.gov.in', password: 'admin123' });
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.logo}>🏆</div>
          <h2 style={styles.title}>Welcome Back</h2>
          <p style={styles.subtitle}>Login to SAI Talent Assessment Portal</p>
        </div>

        {error && <div style={styles.error}>❌ {error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Email Address</label>
            <input type="email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} style={styles.input} placeholder="your@email.com" required />
          </div>
          <div style={styles.field}>
            <label style={styles.label}>Password</label>
            <input type="password" value={formData.password} onChange={e => setFormData({ ...formData, password: e.target.value })} style={styles.input} placeholder="••••••••" required />
          </div>
          <button type="submit" style={styles.submitBtn} disabled={loading}>
            {loading ? '⏳ Logging in...' : '🔐 Login'}
          </button>
        </form>

        <div style={styles.divider}><span>Quick Demo Login</span></div>

        <div style={styles.demoButtons}>
          <button onClick={() => fillCredentials('athlete')} style={styles.demoBtn}>
            <span style={styles.demoBtnIcon}>👤</span>
            <div>
              <div style={styles.demoBtnTitle}>Sample Athlete</div>
              <div style={styles.demoBtnSub}>rahul.kumar@example.com</div>
            </div>
          </button>
          <button onClick={() => fillCredentials('admin')} style={{ ...styles.demoBtn, borderColor: '#1e3a8a' }}>
            <span style={styles.demoBtnIcon}>🛡️</span>
            <div>
              <div style={styles.demoBtnTitle}>Admin Account</div>
              <div style={styles.demoBtnSub}>admin@sai.gov.in</div>
            </div>
          </button>
        </div>

        <p style={styles.footer}>
          Don't have an account? <Link to="/register" style={styles.link}>Register here</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: { minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 1rem' },
  card: { backgroundColor: 'white', padding: '2.5rem', borderRadius: '16px', boxShadow: '0 8px 24px rgba(0,0,0,0.12)', width: '100%', maxWidth: '440px' },
  header: { textAlign: 'center', marginBottom: '2rem' },
  logo: { fontSize: '3rem', marginBottom: '0.5rem' },
  title: { fontSize: '1.75rem', color: '#1e3a8a', margin: '0 0 0.5rem 0' },
  subtitle: { color: '#6b7280', fontSize: '0.9rem', margin: 0 },
  error: { backgroundColor: '#fee2e2', color: '#dc2626', padding: '0.75rem 1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.9rem' },
  form: { display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' },
  field: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  label: { fontSize: '0.9rem', fontWeight: '600', color: '#374151' },
  input: { padding: '0.75rem 1rem', border: '1.5px solid #d1d5db', borderRadius: '8px', fontSize: '1rem', outline: 'none' },
  submitBtn: { backgroundColor: '#1e3a8a', color: 'white', padding: '0.875rem', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer' },
  divider: { textAlign: 'center', position: 'relative', margin: '1.5rem 0', color: '#9ca3af', fontSize: '0.85rem' },
  demoButtons: { display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' },
  demoBtn: { display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.875rem 1rem', border: '1.5px solid #e5e7eb', borderRadius: '8px', backgroundColor: '#f9fafb', cursor: 'pointer', textAlign: 'left' },
  demoBtnIcon: { fontSize: '1.75rem', flexShrink: 0 },
  demoBtnTitle: { fontWeight: '700', color: '#1f2937', fontSize: '0.9rem' },
  demoBtnSub: { color: '#6b7280', fontSize: '0.8rem', marginTop: '0.1rem' },
  footer: { textAlign: 'center', color: '#6b7280', fontSize: '0.9rem', margin: 0 },
  link: { color: '#1e3a8a', fontWeight: '700', textDecoration: 'none' }
};

export default Login;
