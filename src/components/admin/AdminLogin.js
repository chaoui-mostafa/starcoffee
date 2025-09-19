import { useState } from 'react';
import { RiAdminLine, RiLockLine, RiUserLine } from 'react-icons/ri';
import './AdminLogin.css';

const AdminLogin = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple authentication (in real app, connect to backend)
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      onLogin(true);
      setError('');
    } else {
      setError('Invalid credentials. Try admin/admin123');
    }
  };

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="admin-login-container">
      <div className="admin-login-form">
        <div className="login-header">
          <RiAdminLine className="login-icon" />
          <h2>StarCoffee Admin</h2>
          <p>Sign in to manage your coffee shop</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <RiUserLine className="input-icon" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={credentials.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <RiLockLine className="input-icon" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={credentials.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button">Sign In</button>
        </form>

        <div className="demo-credentials">
          <p>Demo: admin / admin123</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;