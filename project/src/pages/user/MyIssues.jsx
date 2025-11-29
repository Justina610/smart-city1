import { useState, useEffect } from 'react';
import { getFromStorage } from '../../utils/storage';
import Navbar from '../../components/Navbar';
import IssueCard from '../../components/IssueCard';

function MyIssues() {
  const [issues, setIssues] = useState([]);
  const [currentUser, setCurrentUser] = useState('');

  useEffect(() => {
    const user = localStorage.getItem('currentUser') || 'Guest';
    setCurrentUser(user);
    loadIssues(user);
  }, []);

  const loadIssues = (user) => {
    const allIssues = getFromStorage('issues');
    const userIssues = allIssues.filter(issue => issue.user === user);
    setIssues(userIssues);
  };

  const getStatusCount = (status) => {
    return issues.filter(issue => issue.status === status).length;
  };

  return (
    <div>
      <Navbar isAdmin={false} />
      <div style={styles.container}>
        <h1 style={styles.title}>My Issues</h1>
        <p style={styles.subtitle}>Track the status of your reported issues</p>

        <div style={styles.statsGrid}>
          <div style={{...styles.statCard, borderLeft: '4px solid #f39c12'}}>
            <h3 style={styles.statNumber}>{getStatusCount('Pending')}</h3>
            <p style={styles.statLabel}>Pending</p>
          </div>
          <div style={{...styles.statCard, borderLeft: '4px solid #3498db'}}>
            <h3 style={styles.statNumber}>{getStatusCount('In-Progress')}</h3>
            <p style={styles.statLabel}>In Progress</p>
          </div>
          <div style={{...styles.statCard, borderLeft: '4px solid #27ae60'}}>
            <h3 style={styles.statNumber}>{getStatusCount('Done')}</h3>
            <p style={styles.statLabel}>Completed</p>
          </div>
        </div>

        <div style={styles.issuesList}>
          {issues.length === 0 ? (
            <div style={styles.emptyState}>
              <p style={styles.emptyMessage}>You haven't reported any issues yet.</p>
              <a href="/user/report-issue" style={styles.reportBtn}>
                Report Your First Issue
              </a>
            </div>
          ) : (
            issues.map(issue => (
              <IssueCard key={issue.id} issue={issue} isAdmin={false} />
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
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: '#7f8c8d',
    marginBottom: '2rem',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem',
  },
  statCard: {
    backgroundColor: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  statNumber: {
    fontSize: '2.5rem',
    color: '#2c3e50',
    margin: '0 0 0.5rem 0',
  },
  statLabel: {
    color: '#7f8c8d',
    margin: 0,
  },
  issuesList: {
    marginTop: '1.5rem',
  },
  emptyState: {
    backgroundColor: '#fff',
    padding: '3rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  emptyMessage: {
    color: '#7f8c8d',
    fontSize: '1.125rem',
    marginBottom: '1.5rem',
  },
  reportBtn: {
    display: 'inline-block',
    padding: '0.75rem 1.5rem',
    backgroundColor: '#3498db',
    color: '#fff',
    textDecoration: 'none',
    borderRadius: '4px',
  },
};

export default MyIssues;
