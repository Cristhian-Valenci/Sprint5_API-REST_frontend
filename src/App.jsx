// src/App.jsx
import React, { useState, useEffect } from 'react';
import { AuthForm } from './components/auth/AuthForm';
import { Navbar } from './components/layout/Navbar';
import { CocktailsView } from './components/cocktails/CocktailsView';
import { IngredientsView } from './components/ingredients/IngredientsView';
import { ProfileView } from './components/profile/ProfileView';
import { api } from './services/api';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('cocktails');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
    setLoading(false);
  }, []);

  const handleLogin = () => {
    const userData = localStorage.getItem('user');
    setUser(JSON.parse(userData));
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    await api.logout();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mb-4"></div>
          <p className="text-xl text-gray-600">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      {currentView === 'cocktails' && <CocktailsView />}
      {currentView === 'ingredients' && <IngredientsView />}
      {currentView === 'profile' && (
        <ProfileView 
          user={user} 
          onLogout={handleLogout}
          onBack={() => setCurrentView('cocktails')}
        />
      )}
    </div>
  );
}