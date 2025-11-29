import { useState, useEffect } from 'react';
import { getFromStorage } from '../../utils/storage';
import Navbar from '../../components/Navbar';
import CityCard from '../../components/CityCard';

function CityDetails() {
  const [cities, setCities] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadCities();
  }, []);

  const loadCities = () => {
    const data = getFromStorage('cityData');
    setCities(data);
  };

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    city.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Navbar isAdmin={false} />
      <div style={styles.container}>
        <h1 style={styles.title}>City Details</h1>

        <div style={styles.searchBar}>
          <input
            type="text"
            placeholder="Search cities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
          <span style={styles.count}>
            {filteredCities.length} {filteredCities.length === 1 ? 'city' : 'cities'} found
          </span>
        </div>

        <div style={styles.citiesList}>
          {filteredCities.length === 0 ? (
            <p style={styles.emptyMessage}>
              {cities.length === 0 ? 'No cities available yet.' : 'No cities match your search.'}
            </p>
          ) : (
            filteredCities.map(city => (
              <CityCard key={city.id} city={city} isAdmin={false} />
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
  searchBar: {
    backgroundColor: '#fff',
    padding: '1rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  searchInput: {
    flex: 1,
    padding: '0.75rem',
    fontSize: '1rem',
    border: '1px solid #ddd',
    borderRadius: '4px',
  },
  count: {
    color: '#7f8c8d',
    whiteSpace: 'nowrap',
  },
  citiesList: {
    marginTop: '1.5rem',
  },
  emptyMessage: {
    color: '#7f8c8d',
    textAlign: 'center',
    padding: '2rem',
  },
};

export default CityDetails;
