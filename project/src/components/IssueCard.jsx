function IssueCard({ issue, onUpdateStatus, onDelete, isAdmin }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pending': return '#f39c12';
      case 'In-Progress': return '#3498db';
      case 'Done': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3 style={styles.category}>{issue.category}</h3>
        <span style={{ ...styles.status, backgroundColor: getStatusColor(issue.status) }}>
          {issue.status}
        </span>
      </div>
      <p style={styles.user}><strong>Reported by:</strong> {issue.user}</p>
      <p style={styles.description}>{issue.description}</p>
      {isAdmin && (
        <div style={styles.actions}>
          <select
            value={issue.status}
            onChange={(e) => onUpdateStatus(issue.id, e.target.value)}
            style={styles.select}
          >
            <option value="Pending">Pending</option>
            <option value="In-Progress">In-Progress</option>
            <option value="Done">Done</option>
          </select>
          <button onClick={() => onDelete(issue.id)} style={styles.deleteBtn}>Delete</button>
        </div>
      )}
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: '#fff',
    borderRadius: '8px',
    padding: '1.5rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '1rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '0.5rem',
  },
  category: {
    color: '#2c3e50',
    margin: 0,
  },
  status: {
    color: '#fff',
    padding: '0.25rem 0.75rem',
    borderRadius: '12px',
    fontSize: '0.875rem',
    fontWeight: 'bold',
  },
  user: {
    color: '#555',
    marginBottom: '0.5rem',
  },
  description: {
    color: '#666',
    lineHeight: '1.6',
  },
  actions: {
    marginTop: '1rem',
    display: 'flex',
    gap: '0.5rem',
    alignItems: 'center',
  },
  select: {
    padding: '0.5rem',
    borderRadius: '4px',
    border: '1px solid #ddd',
    fontSize: '1rem',
  },
  deleteBtn: {
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};

export default IssueCard;
