import React from 'react';
import { RiUserLine, RiShoppingBagLine, RiBillLine, RiMoneyDollarBoxLine } from 'react-icons/ri';

const DashboardHome = () => {
  // Sample data - in real app, fetch from API
  const stats = [
    { label: 'Total Orders', value: '1,248', icon: <RiBillLine />, change: '+12%' },
    { label: 'Total Revenue', value: '$12,845', icon: <RiMoneyDollarBoxLine />, change: '+8%' },
    { label: 'Total Products', value: '42', icon: <RiShoppingBagLine />, change: '+5%' },
    { label: 'Total Customers', value: '584', icon: <RiUserLine />, change: '+15%' },
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', amount: '$19.90', status: 'Completed' },
    { id: '#ORD-002', customer: 'Jane Smith', amount: '$25.50', status: 'Processing' },
    { id: '#ORD-003', customer: 'Mike Johnson', amount: '$15.25', status: 'Completed' },
    { id: '#ORD-004', customer: 'Sarah Wilson', amount: '$32.75', status: 'Pending' },
  ];

  return (
    <div className="dashboard-home">
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-info">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
              <span className={`stat-change ${stat.change.includes('+') ? 'positive' : 'negative'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-content">
        <div className="recent-orders">
          <h2>Recent Orders</h2>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order, index) => (
                <tr key={index}>
                  <td>{order.id}</td>
                  <td>{order.customer}</td>
                  <td>{order.amount}</td>
                  <td>
                    <span className={`status-badge ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="quick-actions">
          <h2>Quick Actions</h2>
          <div className="action-buttons">
            <button className="action-btn">Add New Product</button>
            <button className="action-btn">View All Orders</button>
            <button className="action-btn">Generate Report</button>
            <button className="action-btn">Manage Users</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;