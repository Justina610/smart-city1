import { useState, useEffect } from 'react';
import { getFromStorage } from '../../utils/storage';
import Navbar from '../../components/Navbar';

function UserDashboard() {
  const [stats, setStats] = useState({
    cities: 0,
    myIssues: 0,
    totalIssues: 0,
    totalFeedback: 0,
  });

  useEffect(() => {
    const cities = getFromStorage('cityData');
    const issues = getFromStorage('issues');
    const feedback = getFromStorage('feedback');
    const currentUser = localStorage.getItem('currentUser') || 'Guest';

    setStats({
      cities: cities.length,
      myIssues: issues.filter(i => i.user === currentUser).length,
      totalIssues: issues.length,
      totalFeedback: feedback.length,
    });
  }, []);

  return (
    <div>
      <Navbar isAdmin={false} />
      <div style={styles.container}>
        <h1 style={styles.title}>User Dashboard</h1>
        <p style={styles.welcome}>Welcome to Smart City Management System</p>

        <div style={styles.grid}>
          <div style={{...styles.card, borderLeft: '4px solid #3498db'}}>
            <h2 style={styles.statNumber}>{stats.cities}</h2>
            <p style={styles.statLabel}>Available Cities</p>
          </div>
          <div style={{...styles.card, borderLeft: '4px solid #27ae60'}}>
            <h2 style={styles.statNumber}>{stats.myIssues}</h2>
            <p style={styles.statLabel}>My Reported Issues</p>
          </div>
          <div style={{...styles.card, borderLeft: '4px solid #f39c12'}}>
            <h2 style={styles.statNumber}>{stats.totalIssues}</h2>
            <p style={styles.statLabel}>Community Issues</p>
          </div>
          <div style={{...styles.card, borderLeft: '4px solid #9b59b6'}}>
            <h2 style={styles.statNumber}>{stats.totalFeedback}</h2>
            <p style={styles.statLabel}>Total Feedback</p>
          </div>
        </div>

        <div style={styles.actionsCard}>
          <h2 style={styles.actionsTitle}>Quick Actions</h2>
          <div style={styles.actionsList}>
            <a href="/user/city-details" style={styles.actionLink}>
              View City Details
            </a>
            <a href="/user/report-issue" style={styles.actionLink}>
              Report an Issue
            </a>
            <a href="/user/feedback" style={styles.actionLink}>
              Give Feedback
            </a>
            <a href="/user/my-issues" style={styles.actionLink}>
              Track My Issues
            </a>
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
    marginBottom: '0.5rem',
  },
  welcome: {
    color: '#7f8c8d',
    marginBottom: '2rem',
    fontSize: '1.125rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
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
  actionsCard: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  actionsTitle: {
    color: '#2c3e50',
    marginBottom: '1rem',
  },
  actionsList: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
  },
  actionLink: {
    display: 'block',
    padding: '1rem',
    backgroundColor: '#3498db',
    color: '#fff',
    textAlign: 'center',
    textDecoration: 'none',
    borderRadius: '4px',
    transition: 'background-color 0.3s',
  },
};

export default UserDashboard;
