import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components';
import { useAuth } from '../context';
import './Dashboard.css';

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="dashboard-header-content">
          <h1 className="dashboard-logo">AuthApp</h1>
          <Button variant="secondary" onClick={handleLogout}>
            Sign Out
          </Button>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="dashboard-card">
          <div className="dashboard-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <h2 className="dashboard-greeting">
            Welcome, {user?.name}!
          </h2>
          <p className="dashboard-email">{user?.email}</p>
          <p className="dashboard-description">
            You have successfully signed in to your account.
            This is your dashboard where you can manage your profile and settings.
          </p>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
