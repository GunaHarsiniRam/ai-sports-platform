import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { testService, resultService } from '../services/api';
import { AuthContext } from '../utils/AuthContext';

const FITNESS_TESTS = [
  { name: 'Height Measurement', category: 'measurement', unit: 'cm', aiEnabled: false, icon: '📏', description: 'Measure standing height without shoes', instructions: ['Stand straight against a wall', 'Remove shoes', 'Look straight ahead', 'Record measurement'] },
  { name: 'Weight Measurement', category: 'measurement', unit: 'kg', aiEnabled: false, icon: '⚖️', description: 'Measure body weight on a scale', instructions: ['Step on scale', 'Stand still', 'Record weight in kg'] },
  { name: 'Sit and Reach', category: 'flexibility', unit: 'cm', aiEnabled: true, icon: '🤸', description: 'Flexibility test for lower back and hamstrings', instructions: ['Sit with legs fully extended', 'Slowly reach forward', 'Hold for 2 seconds', 'Record distance reached'] },
  { name: 'Standing Vertical Jump', category: 'strength', unit: 'cm', aiEnabled: true, icon: '⬆️', description: 'Lower body explosive strength test', instructions: ['Stand beside a wall', 'Mark standing reach height', 'Jump as high as possible', 'Mark highest point reached'] },
  { name: 'Standing Broad Jump', category: 'strength', unit: 'cm', aiEnabled: true, icon: '↔️', description: 'Horizontal jump distance test', instructions: ['Stand behind the starting line', 'Jump forward with both feet', 'Land with both feet', 'Measure distance from line'] },
  { name: 'Medicine Ball Throw', category: 'strength', unit: 'meters', aiEnabled: true, icon: '🏀', description: 'Upper body strength test', instructions: ['Hold 2kg medicine ball', 'Stand behind the line', 'Throw forward with both hands', 'Measure distance'] },
  { name: '30m Sprint', category: 'speed', unit: 'seconds', aiEnabled: true, icon: '🏃', description: 'Speed test over 30 meters', instructions: ['Start from standing position', 'Sprint 30 meters at full speed', 'Stop the timer at finish line', 'Record time in seconds'] },
  { name: '4x10m Shuttle Run', category: 'agility', unit: 'seconds', aiEnabled: true, icon: '🔄', description: 'Agility and change of direction test', instructions: ['Start at one end', 'Sprint 10m and touch the line', 'Return and repeat 4 times', 'Record total time'] },
  { name: 'Sit-Ups', category: 'strength', unit: 'reps', aiEnabled: true, icon: '💪', description: 'Core strength test - max reps in 60 seconds', instructions: ['Lie on back with knees bent', 'Place hands behind head', 'Perform sit-ups for 60 seconds', 'Count total repetitions'] },
  { name: 'Endurance Run', category: 'endurance', unit: 'minutes', aiEnabled: true, icon: '🏅', description: '800m (under 12) or 1.6km (12+) run', instructions: ['Warm up before starting', 'Run at a steady pace', 'Complete the full distance', 'Record total time'] }
];

const SAMPLE_RESULTS = [
  { testName: 'Sit-Ups', score: 42, unit: 'reps', status: 'completed', date: '2024-01-15', confidence: 92, reps: 42 },
  { testName: 'Standing Vertical Jump', score: 58, unit: 'cm', status: 'completed', date: '2024-01-14', confidence: 88, height: 58 },
  { testName: '30m Sprint', score: 4.8, unit: 'seconds', status: 'completed', date: '2024-01-13', confidence: 85, time: 4.8 },
  { testName: 'Standing Broad Jump', score: 215, unit: 'cm', status: 'completed', date: '2024-01-12', confidence: 90, distance: 215 },
  { testName: 'Sit and Reach', score: 28, unit: 'cm', status: 'completed', date: '2024-01-11', confidence: 87, distance: 28 },
  { testName: '4x10m Shuttle Run', score: 11.2, unit: 'seconds', status: 'processing', date: '2024-01-10', confidence: 0 },
  { testName: 'Medicine Ball Throw', score: 9.5, unit: 'meters', status: 'completed', date: '2024-01-09', confidence: 83, distance: 9.5 },
  { testName: 'Endurance Run', score: 5.2, unit: 'minutes', status: 'pending', date: '2024-01-08', confidence: 0 }
];

const LEADERBOARD_DATA = [
  { rank: 1, name: 'Arjun Singh', state: 'Punjab', age: 20, gender: 'male', score: 52, test: 'Sit-Ups', unit: 'reps' },
  { rank: 2, name: 'Rahul Kumar', state: 'Bihar', age: 18, gender: 'male', score: 42, test: 'Sit-Ups', unit: 'reps' },
  { rank: 3, name: 'Vikram Reddy', state: 'Telangana', age: 19, gender: 'male', score: 38, test: 'Sit-Ups', unit: 'reps' },
  { rank: 4, name: 'Priya Sharma', state: 'Rajasthan', age: 16, gender: 'female', score: 35, test: 'Sit-Ups', unit: 'reps' },
  { rank: 5, name: 'Sneha Patel', state: 'Gujarat', age: 17, gender: 'female', score: 32, test: 'Sit-Ups', unit: 'reps' },
  { rank: 6, name: 'Anjali Nair', state: 'Kerala', age: 15, gender: 'female', score: 30, test: 'Sit-Ups', unit: 'reps' }
];

const getCategoryColor = (category) => {
  const colors = { measurement: '#3b82f6', strength: '#ef4444', speed: '#f59e0b', agility: '#8b5cf6', endurance: '#10b981', flexibility: '#ec4899' };
  return colors[category] || '#6b7280';
};

const getStatusStyle = (status) => {
  const map = {
    completed: { backgroundColor: '#d1fae5', color: '#065f46' },
    processing: { backgroundColor: '#fef3c7', color: '#92400e' },
    pending: { backgroundColor: '#dbeafe', color: '#1e40af' },
    rejected: { backgroundColor: '#fee2e2', color: '#991b1b' }
  };
  return map[status] || {};
};

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tests');
  const [tests, setTests] = useState([]);
  const [results, setResults] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const testsRes = await testService.getAllTests();
      setTests(testsRes.data.length > 0 ? testsRes.data : FITNESS_TESTS);
    } catch {
      setTests(FITNESS_TESTS);
    }
    try {
      const resultsRes = await resultService.getUserResults();
      setResults(resultsRes.data.length > 0 ? resultsRes.data : SAMPLE_RESULTS);
    } catch {
      setResults(SAMPLE_RESULTS);
    }
    try {
      const lbRes = await resultService.getLeaderboard({});
      setLeaderboard(lbRes.data.length > 0 ? lbRes.data : LEADERBOARD_DATA);
    } catch {
      setLeaderboard(LEADERBOARD_DATA);
    }
    setLoading(false);
  };

  const filteredTests = selectedCategory === 'all'
    ? tests
    : tests.filter(t => (t.category || '').toLowerCase() === selectedCategory);

  const completedCount = results.filter(r => r.status === 'completed').length;
  const processingCount = results.filter(r => r.status === 'processing').length;
  const pendingCount = results.filter(r => r.status === 'pending').length;

  if (loading) return <div style={styles.loading}>⏳ Loading Dashboard...</div>;

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>👋 Welcome, {user?.name || 'Athlete'}!</h1>
          <p style={styles.subtitle}>Track your fitness performance and AI analysis</p>
        </div>
      </div>

      {/* Stats */}
      <div style={styles.statsGrid}>
        <div style={{ ...styles.statCard, borderTop: '4px solid #10b981' }}>
          <div style={styles.statIcon}>✅</div>
          <div style={styles.statValue}>{completedCount}</div>
          <div style={styles.statLabel}>Completed</div>
        </div>
        <div style={{ ...styles.statCard, borderTop: '4px solid #f59e0b' }}>
          <div style={styles.statIcon}>⏳</div>
          <div style={styles.statValue}>{processingCount}</div>
          <div style={styles.statLabel}>Processing</div>
        </div>
        <div style={{ ...styles.statCard, borderTop: '4px solid #3b82f6' }}>
          <div style={styles.statIcon}>📋</div>
          <div style={styles.statValue}>{pendingCount}</div>
          <div style={styles.statLabel}>Pending</div>
        </div>
        <div style={{ ...styles.statCard, borderTop: '4px solid #8b5cf6' }}>
          <div style={styles.statIcon}>🏋️</div>
          <div style={styles.statValue}>{tests.length}</div>
          <div style={styles.statLabel}>Available Tests</div>
        </div>
      </div>

      {/* Tabs */}
      <div style={styles.tabBar}>
        {['tests', 'results', 'leaderboard'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{ ...styles.tabBtn, ...(activeTab === tab ? styles.activeTabBtn : {}) }}
          >
            {tab === 'tests' && '🏋️ Fitness Tests'}
            {tab === 'results' && `📊 My Results (${results.length})`}
            {tab === 'leaderboard' && '🏆 Leaderboard'}
          </button>
        ))}
      </div>

      {/* TESTS TAB */}
      {activeTab === 'tests' && (
        <div>
          {/* Category Filter */}
          <div style={styles.filterBar}>
            {['all', 'measurement', 'strength', 'speed', 'agility', 'endurance', 'flexibility'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  ...styles.filterBtn,
                  backgroundColor: selectedCategory === cat ? '#1e3a8a' : '#f3f4f6',
                  color: selectedCategory === cat ? 'white' : '#374151'
                }}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          <div style={styles.testsGrid}>
            {filteredTests.map((test, idx) => (
              <div key={test._id || idx} style={{ ...styles.testCard, borderLeft: `5px solid ${getCategoryColor(test.category)}` }}>
                <div style={styles.testCardHeader}>
                  <span style={styles.testIcon}>{test.icon || '🏃'}</span>
                  <span style={{ ...styles.categoryBadge, backgroundColor: getCategoryColor(test.category) + '20', color: getCategoryColor(test.category) }}>
                    {test.category}
                  </span>
                </div>
                <h3 style={styles.testName}>{test.name}</h3>
                <p style={styles.testDesc}>{test.description}</p>
                <div style={styles.testMeta}>
                  <span style={styles.unitBadge}>📐 {test.unit}</span>
                  {test.aiEnabled && <span style={styles.aiBadge}>🤖 AI Enabled</span>}
                </div>
                <div style={styles.instructionsBox}>
                  <p style={styles.instructionsTitle}>Instructions:</p>
                  {(test.instructions || []).map((inst, i) => (
                    <p key={i} style={styles.instructionItem}>• {inst}</p>
                  ))}
                </div>
                <button
                  onClick={() => navigate(`/upload/${test._id || idx}`)}
                  style={styles.startBtn}
                >
                  🎬 Start Test & Upload Video
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* RESULTS TAB */}
      {activeTab === 'results' && (
        <div>
          {results.length === 0 ? (
            <div style={styles.emptyBox}>
              <div style={styles.emptyIcon}>📭</div>
              <h3>No Results Yet</h3>
              <p>Go to Fitness Tests tab and upload a video to get started!</p>
              <button onClick={() => setActiveTab('tests')} style={styles.startBtn}>View Tests</button>
            </div>
          ) : (
            <div style={styles.resultsGrid}>
              {results.map((result, idx) => {
                const testName = result.testId?.name || result.testName || 'Unknown Test';
                const unit = result.testId?.unit || result.unit || '';
                const confidence = result.aiAnalysis?.confidence || result.confidence || 0;
                const date = result.createdAt || result.date;
                return (
                  <div key={result._id || idx} style={styles.resultCard}>
                    <div style={styles.resultCardHeader}>
                      <h3 style={styles.resultTestName}>{testName}</h3>
                      <span style={{ ...styles.statusBadge, ...getStatusStyle(result.status) }}>
                        {result.status}
                      </span>
                    </div>
                    {result.score != null && (
                      <div style={styles.scoreBox}>
                        <span style={styles.scoreValue}>{result.score}</span>
                        <span style={styles.scoreUnit}>{unit}</span>
                      </div>
                    )}
                    <div style={styles.resultMeta}>
                      <div style={styles.metaItem}>
                        <span style={styles.metaLabel}>Date</span>
                        <span style={styles.metaValue}>{date ? new Date(date).toLocaleDateString() : 'N/A'}</span>
                      </div>
                      {confidence > 0 && (
                        <div style={styles.metaItem}>
                          <span style={styles.metaLabel}>AI Confidence</span>
                          <span style={styles.metaValue}>{Math.round(confidence)}%</span>
                        </div>
                      )}
                    </div>
                    {confidence > 0 && (
                      <div style={styles.confidenceBar}>
                        <div style={{ ...styles.confidenceFill, width: `${confidence}%`, backgroundColor: confidence > 80 ? '#10b981' : confidence > 60 ? '#f59e0b' : '#ef4444' }} />
                      </div>
                    )}
                    {result.aiAnalysis?.detectedIssues?.length > 0 && (
                      <div style={styles.issuesBox}>
                        ⚠️ {result.aiAnalysis.detectedIssues.join(', ')}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* LEADERBOARD TAB */}
      {activeTab === 'leaderboard' && (
        <div>
          <div style={styles.leaderboardHeader}>
            <h2 style={styles.sectionTitle}>🏆 National Rankings - Sit-Ups</h2>
            <p style={styles.leaderboardSubtitle}>Top performers across India</p>
          </div>
          <div style={styles.leaderboardTable}>
            <div style={styles.leaderboardHead}>
              <span style={{ flex: 0.5 }}>Rank</span>
              <span style={{ flex: 2 }}>Athlete</span>
              <span style={{ flex: 1 }}>State</span>
              <span style={{ flex: 0.5 }}>Age</span>
              <span style={{ flex: 1 }}>Score</span>
            </div>
            {leaderboard.map((entry, idx) => {
              const name = entry.userId?.name || entry.name;
              const state = entry.userId?.profile?.state || entry.state;
              const age = entry.userId?.profile?.age || entry.age;
              const score = entry.score;
              const unit = entry.testId?.unit || entry.unit || '';
              return (
                <div key={idx} style={{ ...styles.leaderboardRow, backgroundColor: idx < 3 ? ['#fffbeb', '#f0fdf4', '#eff6ff'][idx] : 'white' }}>
                  <span style={{ flex: 0.5, fontSize: '1.5rem' }}>
                    {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                  </span>
                  <span style={{ flex: 2, fontWeight: '600', color: '#1f2937' }}>{name}</span>
                  <span style={{ flex: 1, color: '#6b7280' }}>{state}</span>
                  <span style={{ flex: 0.5, color: '#6b7280' }}>{age}</span>
                  <span style={{ flex: 1, fontWeight: 'bold', color: '#1e3a8a' }}>{score} {unit}</span>
                </div>
              );
            })}
          </div>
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
  tabBar: { display: 'flex', gap: '0.5rem', marginBottom: '2rem', borderBottom: '2px solid #e5e7eb', overflowX: 'auto' },
  tabBtn: { padding: '0.75rem 1.5rem', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', fontSize: '1rem', fontWeight: '600', color: '#6b7280', borderBottom: '3px solid transparent', marginBottom: '-2px', whiteSpace: 'nowrap' },
  activeTabBtn: { color: '#1e3a8a', borderBottomColor: '#1e3a8a' },
  filterBar: { display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' },
  filterBtn: { padding: '0.4rem 1rem', border: 'none', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: '600' },
  testsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' },
  testCard: { backgroundColor: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', display: 'flex', flexDirection: 'column', gap: '0.75rem' },
  testCardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  testIcon: { fontSize: '2rem' },
  categoryBadge: { padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase' },
  testName: { fontSize: '1.1rem', fontWeight: '700', color: '#1f2937', margin: 0 },
  testDesc: { fontSize: '0.9rem', color: '#6b7280', margin: 0 },
  testMeta: { display: 'flex', gap: '0.5rem', flexWrap: 'wrap' },
  unitBadge: { backgroundColor: '#f3f4f6', color: '#374151', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' },
  aiBadge: { backgroundColor: '#dbeafe', color: '#1e40af', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem' },
  instructionsBox: { backgroundColor: '#f9fafb', padding: '0.75rem', borderRadius: '6px' },
  instructionsTitle: { fontSize: '0.8rem', fontWeight: '700', color: '#374151', margin: '0 0 0.5rem 0' },
  instructionItem: { fontSize: '0.8rem', color: '#6b7280', margin: '0.2rem 0' },
  startBtn: { backgroundColor: '#1e3a8a', color: 'white', border: 'none', padding: '0.75rem', borderRadius: '6px', cursor: 'pointer', fontSize: '0.95rem', fontWeight: '600', marginTop: 'auto' },
  emptyBox: { textAlign: 'center', padding: '4rem', backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  emptyIcon: { fontSize: '4rem', marginBottom: '1rem' },
  resultsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' },
  resultCard: { backgroundColor: 'white', padding: '1.5rem', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' },
  resultCardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' },
  resultTestName: { fontSize: '1rem', fontWeight: '700', color: '#1f2937', margin: 0 },
  statusBadge: { padding: '0.25rem 0.75rem', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '700', textTransform: 'capitalize', whiteSpace: 'nowrap' },
  scoreBox: { display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1rem' },
  scoreValue: { fontSize: '2.5rem', fontWeight: 'bold', color: '#1e3a8a' },
  scoreUnit: { fontSize: '1rem', color: '#6b7280' },
  resultMeta: { display: 'flex', gap: '1rem', marginBottom: '0.75rem' },
  metaItem: { display: 'flex', flexDirection: 'column', gap: '0.2rem' },
  metaLabel: { fontSize: '0.75rem', color: '#9ca3af', textTransform: 'uppercase', fontWeight: '600' },
  metaValue: { fontSize: '0.9rem', color: '#374151', fontWeight: '600' },
  confidenceBar: { height: '6px', backgroundColor: '#e5e7eb', borderRadius: '3px', overflow: 'hidden', marginBottom: '0.5rem' },
  confidenceFill: { height: '100%', borderRadius: '3px', transition: 'width 0.3s' },
  issuesBox: { fontSize: '0.8rem', color: '#92400e', backgroundColor: '#fef3c7', padding: '0.5rem', borderRadius: '4px' },
  leaderboardHeader: { marginBottom: '1.5rem' },
  sectionTitle: { fontSize: '1.5rem', color: '#1f2937', margin: 0 },
  leaderboardSubtitle: { color: '#6b7280', marginTop: '0.5rem' },
  leaderboardTable: { backgroundColor: 'white', borderRadius: '10px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', overflow: 'hidden' },
  leaderboardHead: { display: 'flex', padding: '1rem 1.5rem', backgroundColor: '#1e3a8a', color: 'white', fontWeight: '700', fontSize: '0.9rem' },
  leaderboardRow: { display: 'flex', alignItems: 'center', padding: '1rem 1.5rem', borderBottom: '1px solid #e5e7eb' }
};

export default Dashboard;
