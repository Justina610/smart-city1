import { useState } from 'react';
import { generateId, addItem } from '../../utils/storage';
import Navbar from '../../components/Navbar';
import { useNavigate } from 'react-router-dom';

function ReportIssue() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    category: '',
    description: '',
  });
  const [success, setSuccess] = useState(false);

  const categories = [
    'Road Damage',
    'Street Light',
    'Garbage Collection',
    'Water Supply',
    'Public Transport',
    'Other',
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentUser = localStorage.getItem('currentUser') || 'Guest';

    const newIssue = {
      id: generateId('issues'),
      user: currentUser,
      category: formData.category,
      description: formData.description,
      status: 'Pending',
    };

    addItem('issues', newIssue);

    setSuccess(true);
    setFormData({ category: '', description: '' });

    setTimeout(() => {
      setSuccess(false);
      navigate('/user/my-issues');
    }, 2000);
  };

  return (
    <div>
      <Navbar isAdmin={false} />
      <div style={styles.container}>
        <h1 style={styles.title}>Report an Issue</h1>

        <div style={styles.formCard}>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({...formData, category: e.target.value})}
                style={styles.select}
                required
              >
                <option value="">Select a category...</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Description</label>
              <textarea
                placeholder="Describe the issue in detail..."
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                style={styles.textarea}
                required
              />
            </div>

            {success && (
              <div style={styles.successMessage}>
                Issue reported successfully! Redirecting...
              </div>
            )}

            <button type="submit" style={styles.submitBtn}>
              Submit Issue
            </button>
          </form>
        </div>

        <div style={styles.infoCard}>
          <h3 style={styles.infoTitle}>Before Reporting</h3>
          <ul style={styles.infoList}>
            <li>Choose the appropriate category for your issue</li>
            <li>Provide detailed description of the problem</li>
            <li>Track your reported issues in "My Issues" section</li>
            <li>Admin will update the status of your issue</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '2rem auto',
    padding: '0 1rem',
  },
  title: {
    color: '#2c3e50',
    marginBottom: '2rem',
  },
  formCard: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '1.5rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    color: '#2c3e50',
    fontWeight: 'bold',
  },
  select: {
    padding: '0.75rem',
    fontSize: '1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  textarea: {
    padding: '0.75rem',
    fontSize: '1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
    minHeight: '120px',
    resize: 'vertical',
  },
  submitBtn: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    backgroundColor: '#27ae60',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  successMessage: {
    padding: '1rem',
    backgroundColor: '#d4edda',
    color: '#155724',
    borderRadius: '4px',
    textAlign: 'center',
  },
  infoCard: {
    backgroundColor: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  infoTitle: {
    color: '#2c3e50',
    marginBottom: '1rem',
  },
  infoList: {
    color: '#555',
    lineHeight: '1.8',
    paddingLeft: '1.5rem',
  },
};

export default ReportIssue;
