import React, { useState, useEffect } from 'react';
import { resultService, testService } from '../services/api';

const Leaderboard = () => {
  const [tests, setTests] = useState([]);
  const [selectedTest, setSelectedTest] = useState('');
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      const response = await testService.getAllTests();
      setTests(response.data);
      if (response.data.length > 0) {
        setSelectedTest(response.data[0]._id);
        fetchLeaderboard(response.data[0]._id);
      }
    } catch (error) {
      console.error('Error fetching tests:', error);
    }
  };

  const fetchLeaderboard = async (testId) => {
    setLoading(true);
    try {
      const response = await resultService.getLeaderboard({ testId });
      setLeaderboard(response.data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTestChange = (e) => {
    const testId = e.target.value;
    setSelectedTest(testId);
    fetchLeaderboard(testId);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🏆 Leaderboard</h2>

      <div style={styles.filter}>
        <label style={styles.label}>Select Test:</label>
        <select 
          value={selectedTest} 
          onChange={handleTestChange}
          style={styles.select}
        >
          {tests.map(test => (
            <option key={test._id} value={test._id}>
              {test.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div style={styles.loading}>Loading...</div>
      ) : leaderboard.length === 0 ? (
        <div style={styles.empty}>No results yet for this test</div>
      ) : (
        <div style={styles.table}>
          {leaderboard.map((result, index) => (
            <div key={result._id} style={styles.row}>
              <div style={styles.rank}>
                {index === 0 && '🥇'}
                {index === 1 && '🥈'}
                {index === 2 && '🥉'}
                {index > 2 && `#${index + 1}`}
              </div>
              <div style={styles.info}>
                <div style={styles.name}>{result.userId?.name}</div>
                <div style={styles.meta}>
                  {result.userId?.profile?.age} years • {result.userId?.profile?.gender}
                </div>
              </div>
              <div style={styles.score}>
                {result.score} {result.testId?.unit}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '0 1rem'
  },
  title: {
    fontSize: '2rem',
    color: '#1e3a8a',
    textAlign: 'center',
    marginBottom: '2rem'
  },
  filter: {
    marginBottom: '2rem',
    display: 'flex',
    gap: '1rem',
    alignItems: 'center'
  },
  label: {
    fontWeight: '600',
    color: '#374151'
  },
  select: {
    flex: 1,
    padding: '0.75rem',
    border: '1px solid #d1d5db',
    borderRadius: '4px',
    fontSize: '1rem'
  },
  loading: {
    textAlign: 'center',
    padding: '3rem',
    color: '#6b7280'
  },
  empty: {
    textAlign: 'center',
    padding: '3rem',
    color: '#6b7280',
    backgroundColor: '#f9fafb',
    borderRadius: '8px'
  },
  table: {
    backgroundColor: 'white',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    overflow: 'hidden'
  },
  row: {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem 1.5rem',
    borderBottom: '1px solid #e5e7eb',
    gap: '1rem'
  },
  rank: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    minWidth: '60px',
    textAlign: 'center'
  },
  info: {
    flex: 1
  },
  name: {
    fontWeight: '600',
    color: '#1f2937',
    fontSize: '1.1rem'
  },
  meta: {
    fontSize: '0.85rem',
    color: '#6b7280',
    marginTop: '0.25rem'
  },
  score: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1e3a8a'
  }
};

export default Leaderboard;
