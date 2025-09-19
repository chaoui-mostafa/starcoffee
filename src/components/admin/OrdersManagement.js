import React, { useState } from 'react';
import { RiSearchLine, RiEyeLine, RiCheckboxCircleLine } from 'react-icons/ri';

const OrdersManagement = () => {
  const [orders, setOrders] = useState([
    { id: '#ORD-001', customer: 'John Doe', date: '2023-12-01', amount: '$19.90', status: 'Completed' },
    { id: '#ORD-002', customer: 'Jane Smith', date: '2023-12-01', amount: '$25.50', status: 'Processing' },
    { id: '#ORD-003', customer: 'Mike Johnson', date: '2023-11-30', amount: '$15.25', status: 'Completed' },
    { id: '#ORD-004', customer: 'Sarah Wilson', date: '2023-11-30', amount: '$32.75', status: 'Pending' },
    { id: '#ORD-005', customer: 'David Brown', date: '2023-11-29', amount: '$28.40', status: 'Completed' },
  ]);

  const [filter, setFilter] = useState('all');

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(order => order.status.toLowerCase() === filter.toLowerCase());

  const updateOrderStatus = (id, newStatus) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="orders-management">
      <div className="section-header">
        <h2>Orders Management</h2>
        <div className="filter-buttons">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All Orders
          </button>
          <button 
            className={filter === 'pending' ? 'active' : ''} 
            onClick={() => setFilter('pending')}
          >
            Pending
          </button>
          <button 
            className={filter === 'processing' ? 'active' : ''} 
            onClick={() => setFilter('processing')}
          >
            Processing
          </button>
          <button 
            className={filter === 'completed' ? 'active' : ''} 
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.date}</td>
                <td>{order.amount}</td>
                <td>
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-view">
                      <RiEyeLine />
                    </button>
                    {order.status !== 'Completed' && (
                      <button 
                        className="btn-complete"
                        onClick={() => updateOrderStatus(order.id, 'Completed')}
                      >
                        <RiCheckboxCircleLine />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersManagement;