import { useState, useEffect } from 'react';
import { getFromStorage } from '../../utils/storage';
import Navbar from '../../components/Navbar';
import FeedbackCard from '../../components/FeedbackCard';

function ViewFeedback({ onLogout }) {
  const [feedback, setFeedback] = useState([]);
  const [filterRating, setFilterRating] = useState('All');

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = () => {
    const data = getFromStorage('feedback');
    setFeedback(data);
  };

  const filteredFeedback = filterRating === 'All'
    ? feedback
    : feedback.filter(f => f.rating === parseInt(filterRating));

  const averageRating = feedback.length > 0
    ? (feedback.reduce((sum, f) => sum + f.rating, 0) / feedback.length).toFixed(1)
    : 0;

  return (
    <div>
      <Navbar isAdmin={true} onLogout={onLogout} />
      <div style={styles.container}>
        <h1 style={styles.title}>View All Feedback</h1>

        <div style={styles.statsCard}>
          <div style={styles.stat}>
            <h2 style={styles.statNumber}>{feedback.length}</h2>
            <p style={styles.statLabel}>Total Feedback</p>
          </div>
          <div style={styles.stat}>
            <h2 style={styles.statNumber}>{averageRating} ⭐</h2>
            <p style={styles.statLabel}>Average Rating</p>
          </div>
        </div>

        <div style={styles.filterBar}>
          <label style={styles.filterLabel}>Filter by Rating:</label>
          <select
            value={filterRating}
            onChange={(e) => setFilterRating(e.target.value)}
            style={styles.filterSelect}
          >
            <option value="All">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
          <span style={styles.count}>
            Showing {filteredFeedback.length} of {feedback.length} feedback
          </span>
        </div>

        <div style={styles.feedbackList}>
          {filteredFeedback.length === 0 ? (
            <p style={styles.emptyMessage}>No feedback found.</p>
          ) : (
            filteredFeedback.map(item => (
              <FeedbackCard key={item.id} feedback={item} />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '2rem auto',
    padding: '0 1rem',
  },
  title: {
    color: '#2c3e50',
    marginBottom: '2rem',
  },
  statsCard: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '1.5rem',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
  },
  stat: {
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    margin: '0 0 0.5rem 0',
  },
  statLabel: {
    fontSize: '1rem',
    color: '#7f8c8d',
    margin: 0,
  },
  filterBar: {
    backgroundColor: '#fff',
    padding: '1rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  filterLabel: {
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  filterSelect: {
    padding: '0.5rem',
    fontSize: '1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  count: {
    color: '#7f8c8d',
    marginLeft: 'auto',
  },
  feedbackList: {
    marginTop: '1.5rem',
  },
  emptyMessage: {
    color: '#7f8c8d',
    textAlign: 'center',
    padding: '2rem',
  },
};

export default ViewFeedback;
