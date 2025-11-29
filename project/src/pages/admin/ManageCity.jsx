import { useState, useEffect } from 'react';
import { getFromStorage, saveToStorage, generateId, deleteItem } from '../../utils/storage';
import Navbar from '../../components/Navbar';
import CityCard from '../../components/CityCard';

function ManageCity({ onLogout }) {
  const [cities, setCities] = useState([]);
  const [formData, setFormData] = useState({
    id: null,
    name: '',
    population: '',
    area: '',
    description: '',
  });
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    loadCities();
  }, []);

  const loadCities = () => {
    const data = getFromStorage('cityData');
    setCities(data);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isEditing) {
      const updatedCities = cities.map(city =>
        city.id === formData.id ? formData : city
      );
      saveToStorage('cityData', updatedCities);
    } else {
      const newCity = {
        ...formData,
        id: generateId('cityData'),
      };
      const updatedCities = [...cities, newCity];
      saveToStorage('cityData', updatedCities);
    }

    resetForm();
    loadCities();
  };

  const handleEdit = (city) => {
    setFormData(city);
    setIsEditing(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this city?')) {
      deleteItem('cityData', id);
      loadCities();
    }
  };

  const resetForm = () => {
    setFormData({
      id: null,
      name: '',
      population: '',
      area: '',
      description: '',
    });
    setIsEditing(false);
  };

  return (
    <div>
      <Navbar isAdmin={true} onLogout={onLogout} />
      <div style={styles.container}>
        <h1 style={styles.title}>Manage Cities</h1>

        <div style={styles.formCard}>
          <h2 style={styles.formTitle}>{isEditing ? 'Edit City' : 'Add New City'}</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <input
              type="text"
              placeholder="City Name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              style={styles.input}
              required
            />
            <input
              type="number"
              placeholder="Population"
              value={formData.population}
              onChange={(e) => setFormData({...formData, population: e.target.value})}
              style={styles.input}
              required
            />
            <input
              type="number"
              placeholder="Area (km²)"
              value={formData.area}
              onChange={(e) => setFormData({...formData, area: e.target.value})}
              style={styles.input}
              required
            />
            <textarea
              placeholder="Description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              style={styles.textarea}
              required
            />
            <div style={styles.buttonGroup}>
              <button type="submit" style={styles.submitBtn}>
                {isEditing ? 'Update City' : 'Add City'}
              </button>
              {isEditing && (
                <button type="button" onClick={resetForm} style={styles.cancelBtn}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div style={styles.citiesList}>
          <h2 style={styles.listTitle}>All Cities ({cities.length})</h2>
          {cities.length === 0 ? (
            <p style={styles.emptyMessage}>No cities added yet.</p>
          ) : (
            cities.map(city => (
              <CityCard
                key={city.id}
                city={city}
                onEdit={handleEdit}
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
  formCard: {
    backgroundColor: '#fff',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '2rem',
  },
  formTitle: {
    color: '#2c3e50',
    marginBottom: '1rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  input: {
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
    minHeight: '100px',
    resize: 'vertical',
  },
  buttonGroup: {
    display: 'flex',
    gap: '0.5rem',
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
  cancelBtn: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    backgroundColor: '#95a5a6',
    color: '#fff',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  citiesList: {
    marginTop: '2rem',
  },
  listTitle: {
    color: '#2c3e50',
    marginBottom: '1rem',
  },
  emptyMessage: {
    color: '#7f8c8d',
    textAlign: 'center',
    padding: '2rem',
  },
};

export default ManageCity;
