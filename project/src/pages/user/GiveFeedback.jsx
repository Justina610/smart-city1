import { useState } from 'react';
import { generateId, addItem } from '../../utils/storage';
import Navbar from '../../components/Navbar';

function GiveFeedback() {
  const [formData, setFormData] = useState({
    rating: 5,
    comment: '',
  });
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const currentUser = localStorage.getItem('currentUser') || 'Guest';

    const newFeedback = {
      id: generateId('feedback'),
      user: currentUser,
      rating: parseInt(formData.rating),
      comment: formData.comment,
    };

    addItem('feedback', newFeedback);

    setSuccess(true);
    setFormData({ rating: 5, comment: '' });

    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <div>
      <Navbar isAdmin={false} />
      <div style={styles.container}>
        <h1 style={styles.title}>Give Feedback</h1>

        <div style={styles.formCard}>
          <p style={styles.description}>
            Share your experience with the Smart City Management System
          </p>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Rating</label>
              <div style={styles.ratingContainer}>
                {[1, 2, 3, 4, 5].map(star => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setFormData({...formData, rating: star})}
                    style={{
                      ...styles.starBtn,
                      fontSize: formData.rating >= star ? '2rem' : '1.5rem',
                      opacity: formData.rating >= star ? 1 : 0.3,
                    }}
                  >
                    ⭐
                  </button>
                ))}
                <span style={styles.ratingText}>
                  {formData.rating} {formData.rating === 1 ? 'star' : 'stars'}
                </span>
              </div>
            </div>

            <div style={styles.formGroup}>
              <label style={styles.label}>Comment</label>
              <textarea
                placeholder="Share your thoughts..."
                value={formData.comment}
                onChange={(e) => setFormData({...formData, comment: e.target.value})}
                style={styles.textarea}
                required
              />
            </div>

            {success && (
              <div style={styles.successMessage}>
                Thank you for your feedback!
              </div>
            )}

            <button type="submit" style={styles.submitBtn}>
              Submit Feedback
            </button>
          </form>
        </div>

        <div style={styles.infoCard}>
          <h3 style={styles.infoTitle}>Your Feedback Matters</h3>
          <p style={styles.infoText}>
            Your feedback helps us improve the Smart City Management System and serve the community better.
            Let us know what you think!
          </p>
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
  description: {
    color: '#7f8c8d',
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
  ratingContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  starBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  ratingText: {
    color: '#2c3e50',
    marginLeft: '0.5rem',
    fontSize: '1.125rem',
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
    marginBottom: '0.5rem',
  },
  infoText: {
    color: '#555',
    lineHeight: '1.6',
  },
};

export default GiveFeedback;
