import React, { useState } from 'react';
import { 
  RiDashboardLine, 
  RiShoppingBagLine, 
  RiUserLine, 
  RiBillLine, 
  RiSettingsLine,
  RiMenuLine,
  RiCloseLine,
  RiLogoutBoxLine
} from 'react-icons/ri';
import DashboardHome from './DashboardHome';
import ProductsManagement from './ProductsManagement';
import OrdersManagement from './OrdersManagement';
import CustomersManagement from './CustomersManagement';
import './AdminDashboard.css';

const AdminDashboard = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderSection = () => {
    switch(activeSection) {
      case 'dashboard': return <DashboardHome />;
      case 'products': return <ProductsManagement />;
      case 'orders': return <OrdersManagement />;
      case 'customers': return <CustomersManagement />;
      default: return <DashboardHome />;
    }
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <RiDashboardLine /> },
    { id: 'products', label: 'Products', icon: <RiShoppingBagLine /> },
    { id: 'orders', label: 'Orders', icon: <RiBillLine /> },
    { id: 'customers', label: 'Customers', icon: <RiUserLine /> },
    { id: 'settings', label: 'Settings', icon: <RiSettingsLine /> },
  ];

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
          <h2>StarCoffee Admin</h2>
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <RiCloseLine /> : <RiMenuLine />}
          </button>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map(item => (
            <button
              key={item.id}
              className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setActiveSection(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              {sidebarOpen && <span className="nav-label">{item.label}</span>}
            </button>
          ))}
        </nav>

        <button className="logout-btn" onClick={onLogout}>
          <RiLogoutBoxLine />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <header className="content-header">
          <h1>{menuItems.find(item => item.id === activeSection)?.label || 'Dashboard'}</h1>
          <div className="user-info">
            <span>Welcome, Admin</span>
          </div>
        </header>

        <div className="content-area">
          {renderSection()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;