import React from 'react';
import { Link } from 'react-router-dom';

const TESTS = [
  { icon: '📏', name: 'Height', category: 'Measurement' },
  { icon: '⚖️', name: 'Weight', category: 'Measurement' },
  { icon: '🤸', name: 'Sit & Reach', category: 'Flexibility' },
  { icon: '⬆️', name: 'Vertical Jump', category: 'Strength' },
  { icon: '↔️', name: 'Broad Jump', category: 'Strength' },
  { icon: '🏀', name: 'Medicine Ball Throw', category: 'Strength' },
  { icon: '🏃', name: '30m Sprint', category: 'Speed' },
  { icon: '🔄', name: 'Shuttle Run', category: 'Agility' },
  { icon: '💪', name: 'Sit-Ups', category: 'Core Strength' },
  { icon: '🏅', name: 'Endurance Run', category: 'Endurance' }
];

const FEATURES = [
  { icon: '📹', title: 'Video Upload', desc: 'Record or upload fitness test videos from anywhere in India' },
  { icon: '🤖', title: 'AI Analysis', desc: 'Automated performance evaluation using MediaPipe & OpenCV' },
  { icon: '📊', title: 'Instant Results', desc: 'Get detailed metrics and performance scores immediately' },
  { icon: '🏆', title: 'Leaderboards', desc: 'Compare your performance with athletes nationwide' },
  { icon: '🛡️', title: 'Cheat Detection', desc: 'AI validates proper form and detects invalid movements' },
  { icon: '📱', title: 'Easy Access', desc: 'Works on any device with a browser and internet connection' }
];

const STATES = ['Bihar', 'Rajasthan', 'Punjab', 'Gujarat', 'Telangana', 'Kerala', 'Maharashtra', 'UP', 'MP', 'Tamil Nadu'];

const Home = () => {
  return (
    <div style={styles.page}>
      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroContent}>
          <div style={styles.heroBadge}>🇮🇳 Smart India Hackathon 2024</div>
          <h1 style={styles.heroTitle}>AI-Powered Sports Talent Assessment</h1>
          <p style={styles.heroSubtitle}>Democratizing sports talent discovery across India</p>
          <p style={styles.heroDesc}>
            Upload videos of standardized fitness tests and receive instant AI-powered performance analysis.
            Help the Sports Authority of India discover talent from every corner of the country.
          </p>
          <div style={styles.heroButtons}>
            <Link to="/register" style={styles.primaryBtn}>🚀 Get Started Free</Link>
            <Link to="/login" style={styles.secondaryBtn}>🔐 Login</Link>
          </div>
          <div style={styles.heroStats}>
            <div style={styles.heroStat}><strong>10</strong> Fitness Tests</div>
            <div style={styles.heroDivider}>|</div>
            <div style={styles.heroStat}><strong>AI</strong> Powered Analysis</div>
            <div style={styles.heroDivider}>|</div>
            <div style={styles.heroStat}><strong>28+</strong> States Covered</div>
          </div>
        </div>
        <div style={styles.heroImage}>
          <div style={styles.heroCard}>
            <div style={styles.heroCardTitle}>🤖 AI Analysis Live</div>
            <div style={styles.heroCardItem}>✅ Pose Detection: Active</div>
            <div style={styles.heroCardItem}>✅ Rep Counter: 42 reps</div>
            <div style={styles.heroCardItem}>✅ Form Score: 92%</div>
            <div style={styles.heroCardItem}>✅ Cheat Detection: Clear</div>
            <div style={styles.heroCardBadge}>Analysis Complete 🎉</div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Why Choose Our Platform?</h2>
        <p style={styles.sectionSubtitle}>Everything you need for standardized sports assessment</p>
        <div style={styles.featuresGrid}>
          {FEATURES.map((f, i) => (
            <div key={i} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <h3 style={styles.featureTitle}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tests */}
      <div style={{ ...styles.section, backgroundColor: '#f0f9ff', padding: '3rem 2rem', borderRadius: '16px' }}>
        <h2 style={styles.sectionTitle}>10 Standardized Fitness Tests</h2>
        <p style={styles.sectionSubtitle}>Based on Sports Authority of India (SAI) assessment protocol</p>
        <div style={styles.testsGrid}>
          {TESTS.map((t, i) => (
            <div key={i} style={styles.testChip}>
              <span style={styles.testChipIcon}>{t.icon}</span>
              <div>
                <div style={styles.testChipName}>{t.name}</div>
                <div style={styles.testChipCat}>{t.category}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>How It Works</h2>
        <p style={styles.sectionSubtitle}>Simple 4-step process to get your performance analyzed</p>
        <div style={styles.stepsGrid}>
          {[
            { step: '1', icon: '📝', title: 'Register', desc: 'Create your athlete profile with basic details' },
            { step: '2', icon: '🎬', title: 'Record Video', desc: 'Perform the fitness test and record a video' },
            { step: '3', icon: '🤖', title: 'AI Analysis', desc: 'Our AI analyzes your performance automatically' },
            { step: '4', icon: '🏆', title: 'Get Results', desc: 'View your scores and compare with others' }
          ].map((s, i) => (
            <div key={i} style={styles.stepCard}>
              <div style={styles.stepNumber}>{s.step}</div>
              <div style={styles.stepIcon}>{s.icon}</div>
              <h3 style={styles.stepTitle}>{s.title}</h3>
              <p style={styles.stepDesc}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* States */}
      <div style={{ ...styles.section, backgroundColor: '#1e3a8a', padding: '3rem 2rem', borderRadius: '16px' }}>
        <h2 style={{ ...styles.sectionTitle, color: 'white' }}>Covering All of India</h2>
        <p style={{ ...styles.sectionSubtitle, color: '#93c5fd' }}>Athletes from every state can participate</p>
        <div style={styles.statesGrid}>
          {STATES.map((state, i) => (
            <div key={i} style={styles.stateChip}>🏴 {state}</div>
          ))}
          <div style={{ ...styles.stateChip, backgroundColor: '#3b82f6' }}>+ 18 more states</div>
        </div>
      </div>

      {/* CTA */}
      <div style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to Discover Your Potential?</h2>
        <p style={styles.ctaDesc}>Join thousands of athletes across India in the SAI talent assessment program</p>
        <div style={styles.heroButtons}>
          <Link to="/register" style={styles.primaryBtn}>🚀 Register as Athlete</Link>
          <Link to="/login" style={{ ...styles.secondaryBtn, borderColor: '#1e3a8a', color: '#1e3a8a' }}>
            🔐 Admin Login
          </Link>
        </div>
        <p style={styles.ctaNote}>
          Admin credentials: <strong>admin@sai.gov.in</strong> / <strong>admin123</strong>
        </p>
      </div>
    </div>
  );
};

const styles = {
  page: { maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' },
  hero: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center', marginBottom: '4rem', padding: '2rem 0' },
  heroContent: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
  heroBadge: { backgroundColor: '#dbeafe', color: '#1e40af', padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', display: 'inline-block', width: 'fit-content' },
  heroTitle: { fontSize: '2.5rem', color: '#1e3a8a', margin: 0, lineHeight: '1.2' },
  heroSubtitle: { fontSize: '1.25rem', color: '#3b82f6', margin: 0, fontWeight: '600' },
  heroDesc: { fontSize: '1rem', color: '#4b5563', lineHeight: '1.7', margin: 0 },
  heroButtons: { display: 'flex', gap: '1rem', flexWrap: 'wrap' },
  primaryBtn: { backgroundColor: '#1e3a8a', color: 'white', padding: '0.9rem 2rem', borderRadius: '8px', textDecoration: 'none', fontSize: '1rem', fontWeight: '700' },
  secondaryBtn: { backgroundColor: 'white', color: '#1e3a8a', padding: '0.9rem 2rem', borderRadius: '8px', textDecoration: 'none', fontSize: '1rem', fontWeight: '700', border: '2px solid #1e3a8a' },
  heroStats: { display: 'flex', gap: '1rem', alignItems: 'center', color: '#6b7280', fontSize: '0.9rem' },
  heroStat: { color: '#374151' },
  heroDivider: { color: '#d1d5db' },
  heroImage: { display: 'flex', justifyContent: 'center' },
  heroCard: { backgroundColor: '#1e3a8a', color: 'white', padding: '2rem', borderRadius: '16px', width: '280px', boxShadow: '0 20px 40px rgba(30,58,138,0.3)' },
  heroCardTitle: { fontSize: '1.1rem', fontWeight: '700', marginBottom: '1.5rem', color: '#93c5fd' },
  heroCardItem: { fontSize: '0.9rem', marginBottom: '0.75rem', color: '#e0f2fe' },
  heroCardBadge: { backgroundColor: '#10b981', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px', textAlign: 'center', marginTop: '1.5rem', fontWeight: '700' },
  section: { marginBottom: '4rem' },
  sectionTitle: { fontSize: '2rem', color: '#1e3a8a', textAlign: 'center', margin: '0 0 0.5rem 0' },
  sectionSubtitle: { color: '#6b7280', textAlign: 'center', marginBottom: '2rem', fontSize: '1rem' },
  featuresGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' },
  featureCard: { backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', textAlign: 'center' },
  featureIcon: { fontSize: '2.5rem', marginBottom: '1rem' },
  featureTitle: { fontSize: '1.1rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.5rem' },
  featureDesc: { fontSize: '0.9rem', color: '#6b7280', lineHeight: '1.6', margin: 0 },
  testsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' },
  testChip: { backgroundColor: 'white', padding: '1rem', borderRadius: '10px', display: 'flex', gap: '0.75rem', alignItems: 'center', boxShadow: '0 2px 4px rgba(0,0,0,0.06)' },
  testChipIcon: { fontSize: '1.75rem', flexShrink: 0 },
  testChipName: { fontWeight: '700', color: '#1f2937', fontSize: '0.9rem' },
  testChipCat: { fontSize: '0.75rem', color: '#6b7280', marginTop: '0.2rem' },
  stepsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' },
  stepCard: { backgroundColor: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', textAlign: 'center', position: 'relative' },
  stepNumber: { position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#1e3a8a', color: 'white', width: '30px', height: '30px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.9rem' },
  stepIcon: { fontSize: '2.5rem', marginBottom: '1rem', marginTop: '0.5rem' },
  stepTitle: { fontSize: '1.1rem', fontWeight: '700', color: '#1f2937', marginBottom: '0.5rem' },
  stepDesc: { fontSize: '0.9rem', color: '#6b7280', margin: 0 },
  statesGrid: { display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' },
  stateChip: { backgroundColor: 'rgba(255,255,255,0.15)', color: 'white', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600' },
  ctaSection: { textAlign: 'center', padding: '3rem', backgroundColor: '#f0f9ff', borderRadius: '16px' },
  ctaTitle: { fontSize: '2rem', color: '#1e3a8a', marginBottom: '1rem' },
  ctaDesc: { color: '#4b5563', marginBottom: '2rem', fontSize: '1.1rem' },
  ctaNote: { color: '#6b7280', fontSize: '0.9rem', marginTop: '1.5rem' }
};

export default Home;
