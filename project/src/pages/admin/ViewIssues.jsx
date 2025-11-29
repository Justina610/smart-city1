import { useState, useEffect } from 'react';
import { getFromStorage, updateItem, deleteItem } from '../../utils/storage';
import Navbar from '../../components/Navbar';
import IssueCard from '../../components/IssueCard';

function ViewIssues({ onLogout }) {
  const [issues, setIssues] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    loadIssues();
  }, []);

  const loadIssues = () => {
    const data = getFromStorage('issues');
    setIssues(data);
  };

  const handleUpdateStatus = (id, newStatus) => {
    updateItem('issues', id, { status: newStatus });
    loadIssues();
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this issue?')) {
      deleteItem('issues', id);
      loadIssues();
    }
  };

  const filteredIssues = filter === 'All'
    ? issues
    : issues.filter(issue => issue.status === filter);

  return (
    <div>
      <Navbar isAdmin={true} onLogout={onLogout} />
      <div style={styles.container}>
        <h1 style={styles.title}>View All Issues</h1>

        <div style={styles.filterBar}>
          <label style={styles.filterLabel}>Filter by Status:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            style={styles.filterSelect}
          >
            <option value="All">All</option>
            <option value="Pending">Pending</option>
            <option value="In-Progress">In-Progress</option>
            <option value="Done">Done</option>
          </select>
          <span style={styles.count}>
            Showing {filteredIssues.length} of {issues.length} issues
          </span>
        </div>

        <div style={styles.issuesList}>
          {filteredIssues.length === 0 ? (
            <p style={styles.emptyMessage}>No issues found.</p>
          ) : (
            filteredIssues.map(issue => (
              <IssueCard
                key={issue.id}
                issue={issue}
                onUpdateStatus={handleUpdateStatus}
                onDelete={handleDelete}
                isAdmin={true}
              />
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
  issuesList: {
    marginTop: '1.5rem',
  },
  emptyMessage: {
    color: '#7f8c8d',
    textAlign: 'center',
    padding: '2rem',
  },
};

export default ViewIssues;
