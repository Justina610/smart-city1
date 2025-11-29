function CityCard({ city, onEdit, onDelete, isAdmin }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.title}>{city.name}</h3>
      <p style={styles.info}><strong>Population:</strong> {city.population}</p>
      <p style={styles.info}><strong>Area:</strong> {city.area} km²</p>
      <p style={styles.description}>{city.description}</p>
      {isAdmin && (
        <div style={styles.actions}>
          <button onClick={() => onEdit(city)} style={styles.editBtn}>Edit</button>
          <button onClick={() => onDelete(city.id)} style={styles.deleteBtn}>Delete</button>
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
  title: {
    color: '#2c3e50',
    marginBottom: '0.5rem',
  },
  info: {
    color: '#555',
    marginBottom: '0.5rem',
  },
  description: {
    color: '#666',
    lineHeight: '1.6',
    marginTop: '0.5rem',
  },
  actions: {
    marginTop: '1rem',
    display: 'flex',
    gap: '0.5rem',
  },
  editBtn: {
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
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

export default CityCard;
