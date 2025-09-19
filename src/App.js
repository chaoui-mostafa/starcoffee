import React, { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Popular from './components/Popular';
import About from './components/About';
import Products from './components/Products';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';
import { useScrollEffects } from './hooks/useScrollEffects';
import { useSwiperAnimation } from './hooks/useSwiperAnimation';
import { use3DEffects } from './hooks/use3DEffects';
import './assets/css/styles.css';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useScrollEffects();
  useSwiperAnimation();
  use3DEffects();

  const handleLogin = (success) => {
    setIsLoggedIn(success);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  // Add admin link to footer or create a secret admin access
  const showAdminButton = window.location.hash === '#admin';

  if (isLoggedIn) {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  if (showAdminButton) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  return (
    <div className="App">
      <Header />
      <main className="main">
        <Home />
        <Popular />
        <About />
        <Products />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
      
      {/* Secret admin access - can be hidden in production */}
      {window.location.hash === '#admin' && (
        <div style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 1000
        }}>
          <button 
            onClick={() => window.location.reload()}
            style={{
              padding: '10px 15px',
              background: '#667eea',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Admin Login
          </button>
        </div>
      )}
    </div>
  );
}

export default App;