import React, { useState } from 'react';
import { 
  RiDashboardLine, 
  RiShoppingBagLine, 
  RiUserLine, 
  RiBillLine, 
  RiSettingsLine,
  RiMenuLine,
  RiCloseLine,
  RiLogoutBoxLine,
  RiArrowLeftSLine,
  RiNotificationLine,
  RiSearchLine
} from 'react-icons/ri';
import DashboardHome from './DashboardHome';
import ProductsManagement from './ProductsManagement';
import OrdersManagement from './OrdersManagement';
import CustomersManagement from './CustomersManagement';

const AdminDashboard = ({ onLogout }) => {
  const [activeSection, setActiveSection] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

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
    { id: 'dashboard', label: 'Dashboard', icon: <RiDashboardLine className="text-xl" /> },
    { id: 'products', label: 'Products', icon: <RiShoppingBagLine className="text-xl" /> },
    { id: 'orders', label: 'Orders', icon: <RiBillLine className="text-xl" /> },
    { id: 'customers', label: 'Customers', icon: <RiUserLine className="text-xl" /> },
    { id: 'settings', label: 'Settings', icon: <RiSettingsLine className="text-xl" /> },
  ];

  const handleNavigation = (sectionId) => {
    setActiveSection(sectionId);
    setMobileSidebarOpen(false);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Overlay */}
      {mobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
        ${mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        ${sidebarOpen ? 'w-64' : 'w-20'}
      `}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            {sidebarOpen && (
              <h2 className="text-xl font-bold text-gray-800">StarCoffee Admin</h2>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              {sidebarOpen ? (
                <RiArrowLeftSLine className="text-xl" />
              ) : (
                <RiMenuLine className="text-xl" />
              )}
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-2 py-4 space-y-1">
            {menuItems.map(item => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`
                  w-full flex items-center px-4 py-3 rounded-lg transition-all duration-200
                  ${activeSection === item.id 
                    ? 'bg-blue-100 text-blue-700 font-medium' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                  }
                `}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {sidebarOpen && (
                  <span className="ml-3">{item.label}</span>
                )}
              </button>
            ))}
          </nav>

          {/* Logout Button */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={onLogout}
              className="w-full flex items-center px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <RiLogoutBoxLine className="text-xl" />
              {sidebarOpen && <span className="ml-3">Logout</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white shadow-sm z-30">
          <div className="flex items-center justify-between px-6 py-4">
            <div className="flex items-center">
              <button
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden p-2 mr-4 rounded-lg hover:bg-gray-100"
              >
                <RiMenuLine className="text-xl" />
              </button>
              
              <h1 className="text-2xl font-semibold text-gray-800">
                {menuItems.find(item => item.id === activeSection)?.label || 'Dashboard'}
              </h1>
            </div>

            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="relative hidden md:block">
                <RiSearchLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Notifications */}
              <button className="p-2 rounded-lg hover:bg-gray-100 relative">
                <RiNotificationLine className="text-xl" />
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>

              {/* User Profile */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-800">Admin User</p>
                  <p className="text-xs text-gray-500">Administrator</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto bg-gray-50 p-6">
          <div className="max-w-7xl mx-auto">
            {renderSection()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;