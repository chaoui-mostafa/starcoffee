import React from 'react';
import { 
  RiUserLine, 
  RiShoppingBagLine, 
  RiBillLine, 
  RiMoneyDollarBoxLine,
  RiAddLine,
  RiListCheck,
  RiFileChartLine,
  RiUserSettingsLine,
  RiArrowUpLine,
  RiArrowDownLine
} from 'react-icons/ri';

const DashboardHome = () => {
  // Sample data - in real app, fetch from API
  const stats = [
    { 
      label: 'Total Orders', 
      value: '1,248', 
      icon: <RiBillLine className="text-2xl" />, 
      change: '+12%',
      trend: 'up',
      bgColor: 'bg-blue-500'
    },
    { 
      label: 'Total Revenue', 
      value: '$12,845', 
      icon: <RiMoneyDollarBoxLine className="text-2xl" />, 
      change: '+8%',
      trend: 'up',
      bgColor: 'bg-green-500'
    },
    { 
      label: 'Total Products', 
      value: '42', 
      icon: <RiShoppingBagLine className="text-2xl" />, 
      change: '+5%',
      trend: 'up',
      bgColor: 'bg-purple-500'
    },
    { 
      label: 'Total Customers', 
      value: '584', 
      icon: <RiUserLine className="text-2xl" />, 
      change: '+15%',
      trend: 'up',
      bgColor: 'bg-orange-500'
    },
  ];

  const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', amount: '$19.90', status: 'Completed' },
    { id: '#ORD-002', customer: 'Jane Smith', amount: '$25.50', status: 'Processing' },
    { id: '#ORD-003', customer: 'Mike Johnson', amount: '$15.25', status: 'Completed' },
    { id: '#ORD-004', customer: 'Sarah Wilson', amount: '$32.75', status: 'Pending' },
    { id: '#ORD-005', customer: 'David Brown', amount: '$28.40', status: 'Completed' },
  ];

  const quickActions = [
    { 
      label: 'Add New Product', 
      icon: <RiAddLine className="text-xl" />, 
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    { 
      label: 'View All Orders', 
      icon: <RiListCheck className="text-xl" />, 
      color: 'bg-green-500 hover:bg-green-600'
    },
    { 
      label: 'Generate Report', 
      icon: <RiFileChartLine className="text-xl" />, 
      color: 'bg-purple-500 hover:bg-purple-600'
    },
    { 
      label: 'Manage Users', 
      icon: <RiUserSettingsLine className="text-xl" />, 
      color: 'bg-orange-500 hover:bg-orange-600'
    },
  ];

  const getStatusBadgeClass = (status) => {
    switch(status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</h3>
                <div className={`flex items-center mt-2 ${stat.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.trend === 'up' ? (
                    <RiArrowUpLine className="mr-1" />
                  ) : (
                    <RiArrowDownLine className="mr-1" />
                  )}
                  <span className="text-sm font-medium">{stat.change}</span>
                </div>
              </div>
              <div className={`p-3 rounded-full ${stat.bgColor} text-white`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Recent Orders</h2>
            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
              View All
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="pb-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="pb-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="pb-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="pb-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="py-4 text-sm font-medium text-gray-900">{order.id}</td>
                    <td className="py-4 text-sm text-gray-600">{order.customer}</td>
                    <td className="py-4 text-sm text-gray-600">{order.amount}</td>
                    <td className="py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeClass(order.status)}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800 mb-6">Quick Actions</h2>
          
          <div className="space-y-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className={`w-full flex items-center justify-center space-x-2 ${action.color} text-white py-3 px-4 rounded-lg font-medium transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-md`}
              >
                {action.icon}
                <span>{action.label}</span>
              </button>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <p className="text-sm text-gray-600">New order #ORD-006 placed</p>
                <span className="text-xs text-gray-400 ml-auto">2m ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-sm text-gray-600">Order #ORD-002 completed</p>
                <span className="text-xs text-gray-400 ml-auto">5m ago</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <p className="text-sm text-gray-600">New customer registered</p>
                <span className="text-xs text-gray-400 ml-auto">10m ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Additional Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100">Average Order Value</p>
              <h3 className="text-2xl font-bold mt-1">$24.50</h3>
            </div>
            <RiMoneyDollarBoxLine className="text-2xl" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Conversion Rate</p>
              <h3 className="text-2xl font-bold mt-1">4.2%</h3>
            </div>
            <RiUserLine className="text-2xl" />
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100">Customer Satisfaction</p>
              <h3 className="text-2xl font-bold mt-1">94%</h3>
            </div>
            <RiShoppingBagLine className="text-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;