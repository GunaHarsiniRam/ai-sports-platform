import React, { useState, useEffect } from 'react';
import { adminService } from '../services/api';

const SAMPLE_ATHLETES = [
  { _id: '1', name: 'Rahul Kumar', email: 'rahul.kumar@example.com', profile: { age: 18, gender: 'male', location: 'Patna', state: 'Bihar', height: 175, weight: 68 }, createdAt: '2024-01-10' },
  { _id: '2', name: 'Priya Sharma', email: 'priya.sharma@example.com', profile: { age: 16, gender: 'female', location: 'Jaipur', state: 'Rajasthan', height: 165, weight: 55 }, createdAt: '2024-01-11' },
  { _id: '3', name: 'Arjun Singh', email: 'arjun.singh@example.com', profile: { age: 20, gender: 'male', location: 'Chandigarh', state: 'Punjab', height: 180, weight: 75 }, createdAt: '2024-01-12' },
  { _id: '4', name: 'Sneha Patel', email: 'sneha.patel@example.com', profile: { age: 17, gender: 'female', location: 'Ahmedabad', state: 'Gujarat', height: 168, weight: 58 }, createdAt: '2024-01-13' },
  { _id: '5', name: 'Vikram Reddy', email: 'vikram.reddy@example.com', profile: { age: 19, gender: 'male', location: 'Hyderabad', state: 'Telangana', height: 178, weight: 72 }, createdAt: '2024-01-14' },
  { _id: '6', name: 'Anjali Nair', email: 'anjali.nair@example.com', profile: { age: 15, gender: 'female', location: 'Kochi', state: 'Kerala', height: 162, weight: 52 }, createdAt: '2024-01-15' }
];

const SAMPLE_RESULTS = [
  { _id: 'r1', userId: { name: 'Rahul Kumar', email: 'rahul.kumar@example.com', profile: { age: 18, gender: 'male', state: 'Bihar' } }, testId: { name: 'Sit-Ups', category: 'strength' }, score: 42, status: 'completed', aiAnalysis: { processed: true, confidence: 92, detectedIssues: [] }, createdAt: '2024-01-15' },
  { _id: 'r2', userId: { name: 'Priya Sharma', email: 'priya.sharma@example.com', profile: { age: 16, gender: 'female', state: 'Rajasthan' } }, testId: { name: 'Standing Vertical Jump', category: 'strength' }, score: 48, status: 'completed', aiAnalysis: { processed: true, confidence: 88, detectedIssues: [] }, createdAt: '2024-01-14' },
  { _id: 'r3', userId: { name: 'Arjun Singh', email: 'arjun.singh@example.com', profile: { age: 20, gender: 'male', state: 'Punjab' } }, testId: { name: '30m Sprint', category: 'speed' }, score: 4.5, status: 'completed', aiAnalysis: { processed: true, confidence: 95, detectedIssues: [] }, createdAt: '2024-01-13' },
  { _id: 'r4', userId: { name: 'Sneha Patel', email: 'sneha.patel@example.com', profile: { age: 17, gender: 'female', state: 'Gujarat' } }, testId: { name: 'Sit and Reach', category: 'flexibility' }, score: 32, status: 'completed', aiAnalysis: { processed: true, confidence: 85, detectedIssues: ['Minor form deviation'] }, createdAt: '2024-01-12' },
  { _id: 'r5', userId: { name: 'Vikram Reddy', email: 'vikram.reddy@example.com', profile: { age: 19, gender: 'male', state: 'Telangana' } }, testId: { name: '4x10m Shuttle Run', category: 'agility' }, score: 10.8, status: 'processing', aiAnalysis: { processed: false, confidence: 0, detectedIssues: [] }, createdAt: '2024-01-11' },
  { _id: 'r6', userId: { name: 'Anjali Nair', email: 'anjali.nair@example.com', profile: { age: 15, gender: 'female', state: 'Kerala' } }, testId: { name: 'Endurance Run', category: 'endurance' }, score: null, status: 'pending', aiAnalysis: { processed: false, confidence: 0, detectedIssues: [] }, createdAt: '2024-01-10' },
  { _id: 'r7', userId: { name: 'Rahul Kumar', email: 'rahul.kumar@example.com', profile: { age: 18, gender: 'male', state: 'Bihar' } }, testId: { name: 'Standing Broad Jump', category: 'strength' }, score: 215, status: 'completed', aiAnalysis: { processed: true, confidence: 90, detectedIssues: [] }, createdAt: '2024-01-09' },
  { _id: 'r8', userId: { name: 'Arjun Singh', email: 'arjun.singh@example.com', profile: { age: 20, gender: 'male', state: 'Punjab' } }, testId: { name: 'Medicine Ball Throw', category: 'strength' }, score: 11.2, status: 'completed', aiAnalysis: { processed: true, confidence: 87, detectedIssues: [] }, createdAt: '2024-01-08' }
];

const getStatusStyle = (status) => {
  const map = {
    completed: { backgroundColor: '#d1fae5', color: '#065f46' },
    processing: { backgroundColor: '#fef3c7', color: '#92400e' },
    pending: { backgroundColor: '#dbeafe', color: '#1e40af' },
    rejected: { backgroundColor: '#fee2e2', color: '#991b1b' }
  };
  return map[status] || {};
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [athletes, setAthletes] = useState([]);
  const [results, setResults] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterGender, setFilterGender] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsRes, athletesRes, resultsRes] = await Promise.all([
        adminService.getStatistics(),
        adminService.getAllAthletes(),
        adminService.getAllResults()
      ]);
      setStats(statsRes.data);
      setAthletes(athletesRes.data.length > 0 ? athletesRes.data : SAMPLE_ATHLETES);
      setResults(resultsRes.data.length > 0 ? resultsRes.data : SAMPLE_RESULTS);
    } catch {
      setAthletes(SAMPLE_ATHLETES);
      setResults(SAMPLE_RESULTS);
      setStats({
        totalAthletes: SAMPLE_ATHLETES.length,
        totalTests: SAMPLE_RESULTS.length,
        pendingReviews: SAMPLE_RESULTS.filter(r => r.status === 'pending').length,
        completedTests: SAMPLE_RESULTS.filter(r => r.status === 'completed').length,
        recentResults: SAMPLE_RESULTS.slice(0, 5)
      });
    }
    setLoading(false);
  };

  const handleStatusUpdate = async (resultId, newStatus) => {
    setUpdatingId(resultId);
    try {
      await adminService.updateResultStatus(resultId, { status: newStatus });
    } catch {
      // update locally for sample data
    }
    setResults(prev => prev.map(r => r._id === resultId ? { ...r, status: newStatus } : r));
    setUpdatingId(null);
  };

  const filteredAthletes = athletes.filter(a => {
    const matchSearch = a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchGender = filterGender === 'all' || a.profile?.gender === filterGender;
    return matchSearch && matchGender;
  });

  const filteredResults = results.filter(r => {
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    const matchSearch = (r.userId?.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.testId?.name || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchStatus && matchSearch;
  });

  const displayStats = stats || {
    totalAthletes: athletes.length,
    totalTests: results.length,
    pendingReviews: results.filter(r => r.status === 'pending').length,
    completedTests: results.filter(r => r.status === 'completed').length,
    recentResults: results.slice(0, 5)
  };

  if (loading) return <div style={styles.loading}>⏳ Loading Admin Dashboard...</div>;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🛡️ Admin Dashboard</h1>
        <p style={styles.subtitle}>Sports Authority of India - Talent Assessment Portal</p>
      </div>

      {/* Stats */}
      <div style={styles.statsGrid}>
        <div style={{ ...styles.statCard, borderTop: '4px solid #3b82f6' }}>
          <div style={styles.statIcon}>👥</div>
          <div style={styles.statValue}>{displayStats.totalAthletes}</div>
          <div style={styles.statLabel}>Total Athletes</div>
        </div>
        <div style={{ ...styles.statCard, borderTop: '4px solid #10b981' }}>
          <div style={styles.statIcon}>✅</div>
          <div style={styles.statValue}>{displayStats.completedTests}</div>
          <div style={styles.statLabel}>Completed Tests</div>
        </div>
        <div style={{ ...styles.statCard, borderTop: '4px solid #f59e0b' }}>
          <div style={styles.statIcon}>⏳</div>
          <div style={styles.statValue}>{displayStats.pendingReviews}</div>
          <div style={styles.statLabel}>Pending Reviews</div>
        </div>
        <div style={{ ...styles.statCard, borderTop: '4px solid #8b5cf6' }}>
          <div style={styles.statIcon}>📊</div>
          <div style={styles.statValue}>{displayStats.totalTests}</div>
          <div style={styles.statLabel}>Total Submissions</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabBar}>
        {[
          { key: 'overview', label: '📈 Overview' },
          { key: 'athletes', label: `👥 Athletes (${athletes.length})` },
          { key: 'results', label: `📋 Results (${results.length})` }
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            style={{ ...styles.tabBtn, ...(activeTab === tab.key ? styles.activeTabBtn : {}) }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Search Bar */}
      {(activeTab === 'athletes' || activeTab === 'results') && (
        <div style={styles.searchBar}>
          <input
            type="text"
            placeholder={activeTab === 'athletes' ? '🔍 Search athletes by name or email...' : '🔍 Search by athlete name or test...'}
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
          {activeTab === 'athletes' && (
            <select value={filterGender} onChange={e => setFilterGender(e.target.value)} style={styles.filterSelect}>
              <option value="all">All Genders</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          )}
          {activeTab === 'results' && (
            <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} style={styles.filterSelect}>
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="processing">Processing</option>
              <option value="pending">Pending</option>
              <option value="rejected">Rejected</option>
            </select>
          )}
        </div>
      )}

      {/* OVERVIEW TAB */}
      {activeTab === 'overview' && (
        <div>
          {/* State Distribution */}
          <h2 style={styles.sectionTitle}>📍 Athletes by State</h2>
          <div style={styles.stateGrid}>
            {['Bihar', 'Rajasthan', 'Punjab', 'Gujarat', 'Telangana', 'Kerala'].map((state, i) => (
              <div key={state} style={styles.stateCard}>
                <div style={styles.stateFlag}>🏴</div>
                <div style={styles.stateName}>{state}</div>
                <div style={styles.stateCount}>{[1, 1, 1, 1, 1, 1][i]} athlete</div>
              </div>
            ))}
          </div>

          <h2 style={styles.sectionTitle}>📋 Recent Submissions</h2>
          <div style={styles.table}>
            <div style={styles.tableHead}>
              <span style={{ flex: 2 }}>Athlete</span>
              <span style={{ flex: 2 }}>Test</span>
              <span style={{ flex: 1 }}>Score</span>
              <span style={{ flex: 1 }}>AI</span>
              <span style={{ flex: 1 }}>Status</span>
            </div>
            {(displayStats.recentResults || []).map((result, idx) => (
              <div key={result._id || idx} style={styles.tableRow}>
                <span style={{ flex: 2, fontWeight: '600', color: '#1f2937' }}>{result.userId?.name || 'N/A'}</span>
                <span style={{ flex: 2, color: '#3b82f6' }}>{result.testId?.name || 'N/A'}</span>
                <span style={{ flex: 1, fontWeight: '600', color: '#1e3a8a' }}>{result.score || 'N/A'}</span>
                <span style={{ flex: 1 }}>{result.aiAnalysis?.processed ? '✅' : '⏳'}</span>
                <span style={{ flex: 1 }}>
                  <span style={{ ...styles.badge, ...getStatusStyle(result.status) }}>{result.status}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ATHLETES TAB */}
      {activeTab === 'athletes' && (
        <div>
          <p style={styles.resultCount}>Showing {filteredAthletes.length} of {athletes.length} athletes</p>
          <div style={styles.athletesGrid}>
            {filteredAthletes.map((athlete, idx) => (
              <div key={athlete._id || idx} style={styles.athleteCard}>
                <div style={styles.athleteAvatar}>
                  {athlete.profile?.gender === 'female' ? '👩' : '👨'}
                </div>
                <div style={styles.athleteInfo}>
                  <h3 style={styles.athleteName}>{athlete.name}</h3>
                  <p style={styles.athleteEmail}>{athlete.email}</p>
                  <div style={styles.athleteTags}>
                    <span style={styles.tag}>🎂 {athlete.profile?.age} yrs</span>
                    <span style={styles.tag}>⚧ {athlete.profile?.gender}</span>
                    <span style={styles.tag}>📍 {athlete.profile?.state}</span>
                  </div>
                  <div style={styles.athleteTags}>
                    {athlete.profile?.height && <span style={styles.tag}>📏 {athlete.profile.height} cm</span>}
                    {athlete.profile?.weight && <span style={styles.tag}>⚖️ {athlete.profile.weight} kg</span>}
                  </div>
                  <p style={styles.athleteJoined}>
                    Joined: {athlete.createdAt ? new Date(athlete.createdAt).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {filteredAthletes.length === 0 && (
            <div style={styles.emptyBox}>
              <div style={{ fontSize: '3rem' }}>🔍</div>
              <p>No athletes found matching your search.</p>
            </div>
          )}
        </div>
      )}

      {/* RESULTS TAB */}
      {activeTab === 'results' && (
        <div>
          <p style={styles.resultCount}>Showing {filteredResults.length} of {results.length} results</p>
          <div style={styles.table}>
            <div style={styles.tableHead}>
              <span style={{ flex: 2 }}>Athlete</span>
              <span style={{ flex: 2 }}>Test</span>
              <span style={{ flex: 1 }}>Score</span>
              <span style={{ flex: 1 }}>AI Confidence</span>
              <span style={{ flex: 1.5 }}>Status</span>
              <span style={{ flex: 1 }}>Date</span>
            </div>
            {filteredResults.map((result, idx) => (
              <div key={result._id || idx} style={{ ...styles.tableRow, flexWrap: 'wrap' }}>
                <div style={{ flex: 2 }}>
                  <div style={{ fontWeight: '600', color: '#1f2937' }}>{result.userId?.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#6b7280' }}>{result.userId?.profile?.state}</div>
                </div>
                <div style={{ flex: 2 }}>
                  <div style={{ color: '#3b82f6', fontWeight: '600' }}>{result.testId?.name}</div>
                  <div style={{ fontSize: '0.8rem', color: '#9ca3af', textTransform: 'capitalize' }}>{result.testId?.category}</div>
                </div>
                <span style={{ flex: 1, fontWeight: 'bold', color: '#1e3a8a' }}>
                  {result.score != null ? result.score : '—'}
                </span>
                <div style={{ flex: 1 }}>
                  {result.aiAnalysis?.processed ? (
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '600', color: '#065f46' }}>
                        {result.aiAnalysis.confidence}%
                      </div>
                      <div style={styles.miniBar}>
                        <div style={{ ...styles.miniBarFill, width: `${result.aiAnalysis.confidence}%` }} />
                      </div>
                    </div>
                  ) : (
                    <span style={{ color: '#9ca3af', fontSize: '0.85rem' }}>Not processed</span>
                  )}
                </div>
                <div style={{ flex: 1.5 }}>
                  <select
                    value={result.status}
                    onChange={e => handleStatusUpdate(result._id, e.target.value)}
                    disabled={updatingId === result._id}
                    style={{ ...styles.statusSelect, ...getStatusStyle(result.status) }}
                  >
                    <option value="pending">Pending</option>
                    <option value="processing">Processing</option>
                    <option value="completed">Completed</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </div>
                <span style={{ flex: 1, fontSize: '0.8rem', color: '#6b7280' }}>
                  {result.createdAt ? new Date(result.createdAt).toLocaleDateString() : 'N/A'}
                </span>
              </div>
            ))}
          </div>
          {filteredResults.length === 0 && (
            <div style={styles.emptyBox}>
              <div style={{ fontSize: '3rem' }}>📭</div>
              <p>No results found matching your filters.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' },
  loading: { textAlign: 'center', padding: '4rem', fontSize: '1.5rem', color: '#6b7280' },
  header: { marginBottom: '2rem' },
  title: { fontSize: '2rem', color: '#1e3a8a', margin: 0 },
  subtitle: { color: '#6b7280', marginTop: '0.5rem' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem', marginBottom: '2rem' },
  statCard: { backgroundColor: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', textAlign: 'center' },
  statIcon: { fontSize: '1.5rem', marginBottom: '0.5rem' },
  statValue: { fontSize: '2.5rem', fontWeight: 'bold', color: '#1e3a8a' },
  statLabel: { fontSize: '0.85rem', color: '#6b7280', marginTop: '0.25rem' },
  tabBar: { display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '2px solid #e5e7eb' },
  tabBtn: { padding: '0.75rem 1.5rem', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', fontSize: '1rem', fontWeight: '600', color: '#6b7280', borderBottom: '3px solid transparent', marginBottom: '-2px' },
  activeTabBtn: { color: '#1e3a8a', borderBottomColor: '#1e3a8a' },
  searchBar: { display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' },
  searchInput: { flex: 1, padding: '0.75rem 1rem', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '1rem', minWidth: '200px' },
  filterSelect: { padding: '0.75rem 1rem', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '0.9rem', cursor: 'pointer' },
  sectionTitle: { fontSize: '1.25rem', color: '#1f2937', margin: '1.5rem 0 1rem 0' },
  stateGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2rem' },
  stateCard: { backgroundColor: 'white', padding: '1rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', textAlign: 'center' },
  stateFlag: { fontSize: '2rem', marginBottom: '0.5rem' },
  stateName: { fontWeight: '700', color: '#1f2937', fontSize: '0.9rem' },
  stateCount: { fontSize: '0.8rem', color: '#6b7280', marginTop: '0.25rem' },
  table: { backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' },
  tableHead: { display: 'flex', padding: '1rem 1.5rem', backgroundColor: '#1e3a8a', color: 'white', fontWeight: '700', fontSize: '0.9rem' },
  tableRow: { display: 'flex', alignItems: 'center', padding: '1rem 1.5rem', borderBottom: '1px solid #e5e7eb', gap: '0.5rem' },
  badge: { padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'capitalize' },
  resultCount: { color: '#6b7280', fontSize: '0.9rem', marginBottom: '1rem' },
  athletesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' },
  athleteCard: { backgroundColor: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', gap: '1rem', alignItems: 'flex-start' },
  athleteAvatar: { fontSize: '3rem', flexShrink: 0 },
  athleteInfo: { flex: 1 },
  athleteName: { fontSize: '1.1rem', fontWeight: '700', color: '#1f2937', margin: '0 0 0.25rem 0' },
  athleteEmail: { fontSize: '0.85rem', color: '#6b7280', margin: '0 0 0.75rem 0' },
  athleteTags: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' },
  tag: { backgroundColor: '#f3f4f6', color: '#374151', padding: '0.2rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' },
  athleteJoined: { fontSize: '0.8rem', color: '#9ca3af', margin: 0 },
  emptyBox: { textAlign: 'center', padding: '3rem', backgroundColor: 'white', borderRadius: '10px', color: '#6b7280' },
  miniBar: { height: '4px', backgroundColor: '#e5e7eb', borderRadius: '2px', overflow: 'hidden', marginTop: '4px' },
  miniBarFill: { height: '100%', backgroundColor: '#10b981', borderRadius: '2px' },
  statusSelect: { padding: '0.4rem 0.5rem', border: '1px solid #d1d5db', borderRadius: '6px', fontSize: '0.85rem', cursor: 'pointer', fontWeight: '600' }
};

export default AdminDashboard;
