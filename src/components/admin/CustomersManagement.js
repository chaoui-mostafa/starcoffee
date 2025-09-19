import React, { useState } from 'react';
import { RiSearchLine, RiMailLine, RiUserLine } from 'react-icons/ri';

const CustomersManagement = () => {
  const [customers, setCustomers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1234567890', orders: 12, joinDate: '2023-01-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+0987654321', orders: 8, joinDate: '2023-02-20' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+1122334455', orders: 15, joinDate: '2023-03-10' },
    { id: 4, name: 'Sarah Wilson', email: 'sarah@example.com', phone: '+5566778899', orders: 5, joinDate: '2023-04-05' },
    { id: 5, name: 'David Brown', email: 'david@example.com', phone: '+6677889900', orders: 20, joinDate: '2023-05-12' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="customers-management">
      <div className="section-header">
        <h2>Customers Management</h2>
        <div className="customer-stats">
          <span>Total Customers: {customers.length}</span>
        </div>
      </div>

      <div className="search-box">
        <RiSearchLine className="search-icon" />
        <input
          type="text"
          placeholder="Search customers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Orders</th>
              <th>Join Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map(customer => (
              <tr key={customer.id}>
                <td>#{customer.id}</td>
                <td>
                  <div className="customer-info">
                    <RiUserLine className="customer-icon" />
                    {customer.name}
                  </div>
                </td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>
                  <span className="order-count">{customer.orders} orders</span>
                </td>
                <td>{customer.joinDate}</td>
                <td>
                  <div className="action-buttons">
                    <button className="btn-email">
                      <RiMailLine />
                    </button>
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

export default CustomersManagement;