import { useState, useEffect } from 'react';
import { getFromStorage } from '../../utils/storage';
import Navbar from '../../components/Navbar';

function AdminDashboard({ onLogout }) {
  const [stats, setStats] = useState({
    cities: 0,
    issues: 0,
    pendingIssues: 0,
    feedback: 0,
  });

  useEffect(() => {
    const cities = getFromStorage('cityData');
    const issues = getFromStorage('issues');
    const feedback = getFromStorage('feedback');

    setStats({
      cities: cities.length,
      issues: issues.length,
      pendingIssues: issues.filter(i => i.status === 'Pending').length,
      feedback: feedback.length,
    });
  }, []);

  return (
    <div>
      <Navbar isAdmin={true} onLogout={onLogout} />
      <div style={styles.container}>
        <h1 style={styles.title}>Admin Dashboard</h1>
        <div style={styles.grid}>
          <div style={{...styles.card, borderLeft: '4px solid #3498db'}}>
            <h2 style={styles.statNumber}>{stats.cities}</h2>
            <p style={styles.statLabel}>Total Cities</p>
          </div>
          <div style={{...styles.card, borderLeft: '4px solid #f39c12'}}>
            <h2 style={styles.statNumber}>{stats.issues}</h2>
            <p style={styles.statLabel}>Total Issues</p>
          </div>
          <div style={{...styles.card, borderLeft: '4px solid #e74c3c'}}>
            <h2 style={styles.statNumber}>{stats.pendingIssues}</h2>
            <p style={styles.statLabel}>Pending Issues</p>
          </div>
          <div style={{...styles.card, borderLeft: '4px solid #27ae60'}}>
            <h2 style={styles.statNumber}>{stats.feedback}</h2>
            <p style={styles.statLabel}>Total Feedback</p>
          </div>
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
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
  },
  card: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  statNumber: {
    fontSize: '3rem',
    color: '#2c3e50',
    margin: '0 0 0.5rem 0',
  },
  statLabel: {
    fontSize: '1.125rem',
    color: '#7f8c8d',
    margin: 0,
  },
};

export default AdminDashboard;
