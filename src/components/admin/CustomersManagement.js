import React, { useState } from 'react';
import { 
  RiSearchLine, 
  RiMailLine, 
  RiUserLine, 
  RiFilterLine,
  RiDownloadLine,
  RiMoreLine,
  RiStarLine,
  RiStarFill,
  RiCalendarLine,
  RiPhoneLine,
  RiArrowUpDownLine,
  RiUserAddLine,
  RiMoneyDollarCircleLine
} from 'react-icons/ri';

const CustomersManagement = () => {
  const [customers, setCustomers] = useState([
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john@example.com', 
      phone: '+1234567890', 
      orders: 12, 
      joinDate: '2023-01-15',
      status: 'Active',
      totalSpent: '$248.50',
      lastOrder: '2023-12-01',
      avatar: '/api/placeholder/40/40'
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      email: 'jane@example.com', 
      phone: '+0987654321', 
      orders: 8, 
      joinDate: '2023-02-20',
      status: 'Active',
      totalSpent: '$189.75',
      lastOrder: '2023-11-28',
      avatar: '/api/placeholder/40/40'
    },
    { 
      id: 3, 
      name: 'Mike Johnson', 
      email: 'mike@example.com', 
      phone: '+1122334455', 
      orders: 15, 
      joinDate: '2023-03-10',
      status: 'VIP',
      totalSpent: '$425.80',
      lastOrder: '2023-12-01',
      avatar: '/api/placeholder/40/40'
    },
    { 
      id: 4, 
      name: 'Sarah Wilson', 
      email: 'sarah@example.com', 
      phone: '+5566778899', 
      orders: 5, 
      joinDate: '2023-04-05',
      status: 'Active',
      totalSpent: '$112.30',
      lastOrder: '2023-11-25',
      avatar: '/api/placeholder/40/40'
    },
    { 
      id: 5, 
      name: 'David Brown', 
      email: 'david@example.com', 
      phone: '+6677889900', 
      orders: 20, 
      joinDate: '2023-05-12',
      status: 'VIP',
      totalSpent: '$589.45',
      lastOrder: '2023-12-01',
      avatar: '/api/placeholder/40/40'
    },
    { 
      id: 6, 
      name: 'Emily Davis', 
      email: 'emily@example.com', 
      phone: '+7788990011', 
      orders: 3, 
      joinDate: '2023-06-18',
      status: 'New',
      totalSpent: '$67.80',
      lastOrder: '2023-11-30',
      avatar: '/api/placeholder/40/40'
    },
    { 
      id: 7, 
      name: 'Michael Clark', 
      email: 'michael@example.com', 
      phone: '+8899001122', 
      orders: 18, 
      joinDate: '2023-07-22',
      status: 'Active',
      totalSpent: '$378.90',
      lastOrder: '2023-11-29',
      avatar: '/api/placeholder/40/40'
    },
    { 
      id: 8, 
      name: 'Jessica Martinez', 
      email: 'jessica@example.com', 
      phone: '+9900112233', 
      orders: 7, 
      joinDate: '2023-08-30',
      status: 'Active',
      totalSpent: '$156.25',
      lastOrder: '2023-11-27',
      avatar: '/api/placeholder/40/40'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('joinDate');
  const [sortOrder, setSortOrder] = useState('desc');

  const statusOptions = ['all', 'Active', 'VIP', 'New', 'Inactive'];

  const filteredCustomers = customers
    .filter(customer => {
      const matchesSearch = customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          customer.phone.includes(searchTerm);
      const matchesStatus = statusFilter === 'all' || customer.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'orders') {
        return sortOrder === 'asc' ? a.orders - b.orders : b.orders - a.orders;
      } else if (sortBy === 'totalSpent') {
        const aAmount = parseFloat(a.totalSpent.replace('$', ''));
        const bAmount = parseFloat(b.totalSpent.replace('$', ''));
        return sortOrder === 'asc' ? aAmount - bAmount : bAmount - aAmount;
      } else if (sortBy === 'joinDate') {
        return sortOrder === 'asc' 
          ? new Date(a.joinDate) - new Date(b.joinDate)
          : new Date(b.joinDate) - new Date(a.joinDate);
      }
      return 0;
    });

  const getStatusColor = (status) => {
    switch(status) {
      case 'VIP': return 'bg-purple-100 text-purple-800';
      case 'New': return 'bg-blue-100 text-blue-800';
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLoyaltyLevel = (orders) => {
    if (orders >= 15) return { level: 'Gold', color: 'text-yellow-600', icon: <RiStarFill className="text-yellow-500" /> };
    if (orders >= 8) return { level: 'Silver', color: 'text-gray-600', icon: <RiStarFill className="text-gray-400" /> };
    if (orders >= 3) return { level: 'Bronze', color: 'text-orange-600', icon: <RiStarLine className="text-orange-400" /> };
    return { level: 'New', color: 'text-blue-600', icon: <RiStarLine className="text-blue-400" /> };
  };

  const handleSort = (column) => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortOrder('desc');
    }
  };

  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === 'Active').length,
    vip: customers.filter(c => c.status === 'VIP').length,
    new: customers.filter(c => c.status === 'New').length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Customers Management</h1>
          <p className="text-gray-600 mt-1">Manage your customer database and relationships</p>
        </div>
        <button className="mt-4 sm:mt-0 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 transition-all duration-200 transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl">
          <RiUserAddLine className="text-xl" />
          <span>Add New Customer</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <RiUserLine className="text-2xl text-blue-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl shadow border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Customers</p>
              <p className="text-2xl font-bold text-gray-800">{stats.active}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <RiUserLine className="text-2xl text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl shadow border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">VIP Customers</p>
              <p className="text-2xl font-bold text-gray-800">{stats.vip}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <RiStarFill className="text-2xl text-purple-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-xl shadow border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">New Customers</p>
              <p className="text-2xl font-bold text-gray-800">{stats.new}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <RiUserAddLine className="text-2xl text-blue-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-6 rounded-xl shadow border border-gray-100">
        <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-4 space-y-4 lg:space-y-0">
          {/* Search */}
          <div className="flex-1 relative">
            <RiSearchLine className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Search customers by name, email, or phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <div className="w-full lg:w-48">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {statusOptions.map(status => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All Statuses' : status}
                </option>
              ))}
            </select>
          </div>

          {/* Export Button */}
          <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2">
            <RiDownloadLine className="text-lg" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('orders')}>
                  <div className="flex items-center">
                    Orders
                    <RiArrowUpDownLine className="ml-1 text-gray-400" />
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('totalSpent')}>
                  <div className="flex items-center">
                    Total Spent
                    <RiArrowUpDownLine className="ml-1 text-gray-400" />
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Loyalty</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer" onClick={() => handleSort('joinDate')}>
                  <div className="flex items-center">
                    Join Date
                    <RiArrowUpDownLine className="ml-1 text-gray-400" />
                  </div>
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredCustomers.map(customer => {
                const loyalty = getLoyaltyLevel(customer.orders);
                return (
                  <tr key={customer.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold mr-3">
                          {customer.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                          <div className="text-sm text-gray-500">ID: #{customer.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{customer.email}</div>
                      <div className="text-sm text-gray-500 flex items-center mt-1">
                        <RiPhoneLine className="mr-1 text-gray-400" />
                        {customer.phone}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                        {customer.orders} orders
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-semibold text-gray-900 flex items-center">
                        <RiMoneyDollarCircleLine className="mr-1 text-green-500" />
                        {customer.totalSpent}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`flex items-center text-xs font-medium ${loyalty.color}`}>
                        {loyalty.icon}
                        <span className="ml-1">{loyalty.level}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(customer.status)}`}>
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600 flex items-center">
                        <RiCalendarLine className="mr-1 text-gray-400" />
                        {customer.joinDate}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors">
                          <RiMailLine className="text-lg" />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                          <RiMoreLine className="text-lg" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Empty State */}
        {filteredCustomers.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <RiSearchLine className="text-3xl text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No customers found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        )}

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">1</span> to <span className="font-medium">8</span> of{' '}
              <span className="font-medium">{filteredCustomers.length}</span> results
            </div>
            <div className="flex space-x-2">
              <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                Previous
              </button>
              <button className="px-3 py-1 border border-gray-300 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                1
              </button>
              <button className="px-3 py-1 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomersManagement;