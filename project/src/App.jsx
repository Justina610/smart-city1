import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import ManageCity from './pages/admin/ManageCity';
import ViewIssues from './pages/admin/ViewIssues';
import ViewFeedback from './pages/admin/ViewFeedback';
import UserDashboard from './pages/user/UserDashboard';
import CityDetails from './pages/user/CityDetails';
import ReportIssue from './pages/user/ReportIssue';
import GiveFeedback from './pages/user/GiveFeedback';
import MyIssues from './pages/user/MyIssues';
import UserLogin from "./pages/user/UserLogin";

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem('currentUser')) {
      localStorage.setItem('currentUser', 'Guest');
    }
  }, []);

  const handleAdminLogin = () => {
    setIsAdmin(true);
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<AdminLogin onLogin={handleAdminLogin} />} />

        <Route
          path="/admin/dashboard"
          element={isAdmin ? <AdminDashboard onLogout={handleAdminLogout} /> : <Navigate to="/" />}
        />
        <Route
          path="/admin/manage-city"
          element={isAdmin ? <ManageCity onLogout={handleAdminLogout} /> : <Navigate to="/" />}
        />
        <Route
          path="/admin/view-issues"
          element={isAdmin ? <ViewIssues onLogout={handleAdminLogout} /> : <Navigate to="/" />}
        />
        <Route
          path="/admin/view-feedback"
          element={isAdmin ? <ViewFeedback onLogout={handleAdminLogout} /> : <Navigate to="/" />}
        />
        <Route path="/user/login" element={<UserLogin />} />
        <Route path="/user/dashboard" element={<UserDashboard />} />
        <Route path="/user/city-details" element={<CityDetails />} />
        <Route path="/user/report-issue" element={<ReportIssue />} />
        <Route path="/user/feedback" element={<GiveFeedback />} />
        <Route path="/user/my-issues" element={<MyIssues />} />
      </Routes>
    </Router>
  );
}

export default App;
