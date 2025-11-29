function FeedbackCard({ feedback }) {
  const renderStars = (rating) => {
    return '⭐'.repeat(rating);
  };

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <p style={styles.user}><strong>{feedback.user}</strong></p>
        <span style={styles.rating}>{renderStars(feedback.rating)}</span>
      </div>
      <p style={styles.comment}>{feedback.comment}</p>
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
  user: {
    color: '#2c3e50',
    margin: 0,
  },
  rating: {
    fontSize: '1.2rem',
  },
  comment: {
    color: '#666',
    lineHeight: '1.6',
  },
};

export default FeedbackCard;
