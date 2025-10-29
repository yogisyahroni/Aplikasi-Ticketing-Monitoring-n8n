import React, { useState, useEffect } from 'react';
import { UserGroupIcon, TicketIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';

const AdminPanel = () => {
  // Mock data for admin panel
  const [stats, setStats] = useState({
    totalUsers: 12,
    activeTickets: 24,
    totalBroadcasts: 342,
    systemHealth: 'Operational'
  });
  
  const [users, setUsers] = useState([
    { id: 1, full_name: 'John Doe', email: 'john@example.com', role: 'admin', created_at: '2024-01-15T10:30:00Z' },
    { id: 2, full_name: 'Jane Smith', email: 'jane@example.com', role: 'agent', created_at: '2024-02-20T14:22:00Z' },
    { id: 3, full_name: 'Bob Johnson', email: 'bob@example.com', role: 'agent', created_at: '2024-03-10T09:15:00Z' },
    { id: 4, full_name: 'Alice Williams', email: 'alice@example.com', role: 'agent', created_at: '2024-04-05T16:45:00Z' },
  ]);
  
  const [newUser, setNewUser] = useState({
    full_name: '',
    email: '',
    password: '',
    role: 'agent'
  });
  
  const [showUserForm, setShowUserForm] = useState(false);

  const handleCreateUser = (e) => {
    e.preventDefault();
    
    // In a real app, this would send a request to the backend
    const userToAdd = {
      ...newUser,
      id: users.length + 1,
      created_at: new Date().toISOString()
    };
    
    setUsers([...users, userToAdd]);
    setNewUser({ full_name: '', email: '', password: '', role: 'agent' });
    setShowUserForm(false);
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Admin Panel</h2>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-full">
                <UserGroupIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <dt className="text-sm font-medium text-gray-500 truncate">Total Users</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.totalUsers}</dd>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="bg-yellow-100 p-3 rounded-full">
                <TicketIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <dt className="text-sm font-medium text-gray-500 truncate">Active Tickets</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.activeTickets}</dd>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-full">
                <ChatBubbleLeftRightIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <dt className="text-sm font-medium text-gray-500 truncate">Total Broadcasts</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.totalBroadcasts}</dd>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-full">
                <div className="h-6 w-6 text-purple-600 flex items-center justify-center">
                  <div className={`h-3 w-3 rounded-full ${stats.systemHealth === 'Operational' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                </div>
              </div>
              <div className="ml-4">
                <dt className="text-sm font-medium text-gray-500 truncate">System Status</dt>
                <dd className="mt-1 text-3xl font-semibold text-gray-900">{stats.systemHealth}</dd>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Management */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg leading-6 font-medium text-gray-900">User Management</h3>
          <button
            type="button"
            onClick={() => setShowUserForm(!showUserForm)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add New User
          </button>
        </div>
        
        {/* Add User Form */}
        {showUserForm && (
          <div className="border-b border-gray-200 p-6">
            <h4 className="text-md font-medium text-gray-900 mb-4">Create New User</h4>
            <form onSubmit={handleCreateUser}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="full_name" className="block text-sm font-medium text-gray-700">Full Name</label>
                  <input
                    type="text"
                    name="full_name"
                    id="full_name"
                    value={newUser.full_name}
                    onChange={(e) => setNewUser({...newUser, full_name: e.target.value})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                  <input
                    type="password"
                    name="password"
                    id="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="role" className="block text-sm font-medium text-gray-700">Role</label>
                  <select
                    name="role"
                    id="role"
                    value={newUser.role}
                    onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                  >
                    <option value="agent">Agent</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>
              
              <div className="mt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowUserForm(false)}
                  className="px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                >
                  Create User
                </button>
              </div>
            </form>
          </div>
        )}
        
        {/* Users List */}
        <ul className="divide-y divide-gray-200">
          {users.map((user) => (
            <li key={user.id}>
              <div className="px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <p className="text-sm font-medium text-indigo-600 truncate">{user.full_name}</p>
                    <span className="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {user.role}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500">
                    <time>{formatDate(user.created_at)}</time>
                  </div>
                </div>
                <div className="mt-2 flex justify-between">
                  <div className="text-sm text-gray-900">{user.email}</div>
                  <div className="flex space-x-2">
                    <button className="text-sm text-indigo-600 hover:text-indigo-900">
                      Edit
                    </button>
                    <button className="text-sm text-red-600 hover:text-red-900">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AdminPanel;