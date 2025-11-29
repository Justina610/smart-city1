import { Link, useNavigate } from 'react-router-dom';

function Navbar({ isAdmin, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>
          Smart City Manager
        </Link>
        <div style={styles.links}>
          {isAdmin ? (
            <>
              <Link to="/admin/dashboard" style={styles.link}>Dashboard</Link>
              <Link to="/admin/manage-city" style={styles.link}>Manage City</Link>
              <Link to="/admin/view-issues" style={styles.link}>Issues</Link>
              <Link to="/admin/view-feedback" style={styles.link}>Feedback</Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/user/dashboard" style={styles.link}>Dashboard</Link>
              <Link to="/user/city-details" style={styles.link}>City Details</Link>
              <Link to="/user/report-issue" style={styles.link}>Report Issue</Link>
              <Link to="/user/feedback" style={styles.link}>Give Feedback</Link>
              <Link to="/user/my-issues" style={styles.link}>My Issues</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    backgroundColor: '#2c3e50',
    padding: '1rem 0',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: '#fff',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textDecoration: 'none',
  },
  links: {
    display: 'flex',
    gap: '1.5rem',
    alignItems: 'center',
  },
  link: {
    color: '#ecf0f1',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'color 0.3s',
  },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
};

export default Navbar;
