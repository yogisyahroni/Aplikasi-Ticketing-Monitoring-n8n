import React, { useState, useEffect } from 'react';
import { 
  ClockIcon, 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  ChatBubbleLeftRightIcon 
} from '@heroicons/react/24/outline';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  // Mock data - in a real app, this would come from an API
  const [dashboardStats, setDashboardStats] = useState({
    open_tickets: 12,
    closed_today: 8,
    failed_broadcasts: 3,
    total_broadcasts_today: 42
  });

  // Mock recent activities data
  const [recentActivities, setRecentActivities] = useState([
    { id: 1, type: 'ticket', title: 'New ticket #CS-2024-1001', description: 'Customer complaint about delayed delivery', time: '2 min ago', status: 'open' },
    { id: 2, type: 'broadcast', title: 'Broadcast sent', description: 'Notification sent for tracking LOG20241030001', time: '15 min ago', status: 'success' },
    { id: 3, type: 'ticket', title: 'Ticket updated', description: 'Ticket #CS-2024-1002 status changed to pending', time: '30 min ago', status: 'pending' },
    { id: 4, type: 'broadcast', title: 'Broadcast failed', description: 'Failed to send notification for tracking LOG20241030002', time: '1 hour ago', status: 'failed' },
    { id: 5, type: 'ticket', title: 'Ticket closed', description: 'Ticket #CS-2024-1000 resolved', time: '2 hours ago', status: 'closed' },
  ]);

  // Mock broadcast stats data
  const broadcastData = [
    { name: 'Mon', success: 40, failed: 2 },
    { name: 'Tue', success: 35, failed: 1 },
    { name: 'Wed', success: 42, failed: 3 },
    { name: 'Thu', success: 38, failed: 0 },
    { name: 'Fri', success: 45, failed: 2 },
    { name: 'Sat', success: 30, failed: 4 },
    { name: 'Sun', success: 28, failed: 1 },
  ];

  // Mock ticket status distribution
  const ticketStatusData = [
    { name: 'Open', value: 12 },
    { name: 'Pending', value: 8 },
    { name: 'On Hold', value: 3 },
    { name: 'Closed', value: 25 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <ChatBubbleLeftRightIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <dt className="text-sm font-medium text-gray-500 truncate">Open Tickets</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{dashboardStats.open_tickets}</dd>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-full">
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <dt className="text-sm font-medium text-gray-500 truncate">Closed Today</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{dashboardStats.closed_today}</dd>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="bg-red-100 p-3 rounded-full">
                <ExclamationTriangleIcon className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <dt className="text-sm font-medium text-gray-500 truncate">Failed Broadcasts</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{dashboardStats.failed_broadcasts}</dd>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-full">
                <ClockIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <dt className="text-sm font-medium text-gray-500 truncate">Broadcasts Today</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{dashboardStats.total_broadcasts_today}</dd>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Broadcast Stats Chart */}
        <div className="bg-white p-6 shadow rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Broadcast Stats (Last 7 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={broadcastData}
              margin={{
                top: 5,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="success" fill="#10B981" name="Success" />
              <Bar dataKey="failed" fill="#EF4444" name="Failed" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Ticket Status Distribution */}
        <div className="bg-white p-6 shadow rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Ticket Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={ticketStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {ticketStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Recent Activities</h3>
        </div>
        <ul className="divide-y divide-gray-200">
          {recentActivities.map((activity) => (
            <li key={activity.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <p className="text-sm font-medium text-indigo-600 truncate">{activity.title}</p>
                    {activity.status === 'open' && (
                      <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        Open
                      </span>
                    )}
                    {activity.status === 'pending' && (
                      <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Pending
                      </span>
                    )}
                    {activity.status === 'failed' && (
                      <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Failed
                      </span>
                    )}
                    {activity.status === 'closed' && (
                      <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        Closed
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-500">
                    <time>{activity.time}</time>
                  </div>
                </div>
                <div className="mt-2">
                  <p className="text-sm text-gray-700">{activity.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;