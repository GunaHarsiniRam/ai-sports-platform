import React from 'react';
import { useNavigate } from 'react-router-dom';

const TestCard = ({ test }) => {
  const navigate = useNavigate();

  const getCategoryColor = (category) => {
    const colors = {
      measurement: '#3b82f6',
      strength: '#ef4444',
      speed: '#f59e0b',
      agility: '#8b5cf6',
      endurance: '#10b981',
      flexibility: '#ec4899'
    };
    return colors[category] || '#6b7280';
  };

  return (
    <div style={{...styles.card, borderLeft: `4px solid ${getCategoryColor(test.category)}`}}>
      <h3 style={styles.title}>{test.name}</h3>
      <p style={styles.category}>{test.category.toUpperCase()}</p>
      <p style={styles.description}>{test.description}</p>
      <div style={styles.footer}>
        <span style={styles.unit}>Unit: {test.unit}</span>
        {test.aiEnabled && <span style={styles.aiBadge}>🤖 AI Enabled</span>}
      </div>
      <button 
        onClick={() => navigate(`/upload/${test._id}`)}
        style={styles.button}
      >
        Start Test
      </button>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem'
  },
  title: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: 0
  },
  category: {
    fontSize: '0.75rem',
    color: '#6b7280',
    fontWeight: '600',
    margin: 0
  },
  description: {
    fontSize: '0.9rem',
    color: '#4b5563',
    margin: 0
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: '0.85rem'
  },
  unit: {
    color: '#6b7280'
  },
  aiBadge: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    padding: '0.25rem 0.5rem',
    borderRadius: '4px',
    fontSize: '0.75rem'
  },
  button: {
    backgroundColor: '#1e3a8a',
    color: 'white',
    border: 'none',
    padding: '0.75rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    marginTop: '0.5rem'
  }
};

export default TestCard;
