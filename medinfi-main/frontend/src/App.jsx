import React, { useState } from 'react';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/dashboard';
import './styles.module.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);

  const handleLogin = (role) => {
    setIsLoggedIn(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
  };

  if (!isLoggedIn) return <LoginPage onLogin={handleLogin} />;

  return <Dashboard onLogout={handleLogout} userRole={userRole} />;
}

export default App;
