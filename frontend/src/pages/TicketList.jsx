import React, { useState, useEffect } from 'react';
import { PlusIcon, MagnifyingGlassIcon, FunnelIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const TicketList = () => {
  // Mock data - in a real app, this would come from an API
  const [tickets, setTickets] = useState([
    { id: 1, ticket_uid: 'CS-20241030-1001', tracking_number: 'LOG20241030001', customer_phone: '+6281234567890', subject: 'Delayed Package', description: 'Customer reports delayed delivery of package', status: 'open', priority: 'high', assigned_to_name: 'John Doe', created_at: '2024-10-30T08:30:00Z' },
    { id: 2, ticket_uid: 'CS-20241030-1002', tracking_number: 'LOG20241030002', customer_phone: '+6281234567891', subject: 'Undelivered Package', description: 'Package marked as delivered but customer says not received', status: 'pending', priority: 'medium', assigned_to_name: 'Jane Smith', created_at: '2024-10-30T09:15:00Z' },
    { id: 3, ticket_uid: 'CS-20241030-1003', tracking_number: 'LOG20241030003', customer_phone: '+6281234567892', subject: 'Wrong Item Received', description: 'Customer received wrong item in package', status: 'on_hold', priority: 'high', assigned_to_name: null, created_at: '2024-10-30T10:20:00Z' },
    { id: 4, ticket_uid: 'CS-20241030-1004', tracking_number: 'LOG20241030004', customer_phone: '+6281234567893', subject: 'Delivery Time Inquiry', description: 'Customer inquires about estimated delivery time', status: 'open', priority: 'low', assigned_to_name: 'Bob Johnson', created_at: '2024-10-30T11:05:00Z' },
    { id: 5, ticket_uid: 'CS-20241030-1005', tracking_number: 'LOG20241030005', customer_phone: '+6281234567894', subject: 'Damaged Package', description: 'Package arrived damaged, customer requests replacement', status: 'closed', priority: 'high', assigned_to_name: 'Alice Williams', created_at: '2024-10-30T12:30:00Z' },
  ]);
  
  const [filteredTickets, setFilteredTickets] = useState(tickets);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [assignedFilter, setAssignedFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);

  // Mock users for assignment
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Bob Johnson' },
    { id: 4, name: 'Alice Williams' }
  ]);

  // Filter tickets based on search and filter criteria
  useEffect(() => {
    let result = tickets;
    
    if (searchTerm) {
      result = result.filter(ticket => 
        ticket.ticket_uid.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.customer_phone.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (statusFilter !== 'all') {
      result = result.filter(ticket => ticket.status === statusFilter);
    }
    
    if (priorityFilter !== 'all') {
      result = result.filter(ticket => ticket.priority === priorityFilter);
    }
    
    if (assignedFilter !== 'all') {
      if (assignedFilter === 'unassigned') {
        result = result.filter(ticket => !ticket.assigned_to_name);
      } else {
        result = result.filter(ticket => ticket.assigned_to_name === assignedFilter);
      }
    }
    
    setFilteredTickets(result);
  }, [searchTerm, statusFilter, priorityFilter, assignedFilter, tickets]);

  // Format status with color
  const getStatusBadge = (status) => {
    switch (status) {
      case 'open':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Open</span>;
      case 'pending':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Pending</span>;
      case 'on_hold':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">On Hold</span>;
      case 'closed':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Closed</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">{status}</span>;
    }
  };

  // Format priority with color
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case 'low':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">Low</span>;
      case 'medium':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Medium</span>;
      case 'high':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">High</span>;
      case 'urgent':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Urgent</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">{priority}</span>;
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Ticket Management</h2>
        
        <div className="mt-4 md:mt-0 flex space-x-2">
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 pr-12 py-2 sm:text-sm border-gray-300 rounded-md"
              placeholder="Search tickets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <button
            type="button"
            className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            onClick={() => setShowFilters(!showFilters)}
          >
            <FunnelIcon className="h-5 w-5 text-gray-400 mr-2" />
            Filters
          </button>
          
          <Link
            to="/tickets/new"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            New Ticket
          </Link>
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
              <select
                id="status"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="on_hold">On Hold</option>
                <option value="closed">Closed</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="priority" className="block text-sm font-medium text-gray-700">Priority</label>
              <select
                id="priority"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="all">All Priorities</option>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="assigned" className="block text-sm font-medium text-gray-700">Assigned To</label>
              <select
                id="assigned"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                value={assignedFilter}
                onChange={(e) => setAssignedFilter(e.target.value)}
              >
                <option value="all">All Assignments</option>
                <option value="unassigned">Unassigned</option>
                {users.map(user => (
                  <option key={user.id} value={user.name}>{user.name}</option>
                ))}
              </select>
            </div>
            
            <div className="flex items-end">
              <button
                type="button"
                className="w-full inline-flex justify-center items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                onClick={() => {
                  setSearchTerm('');
                  setStatusFilter('all');
                  setPriorityFilter('all');
                  setAssignedFilter('all');
                }}
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tickets Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredTickets.length > 0 ? (
            filteredTickets.map((ticket) => (
              <li key={ticket.id}>
                <Link to={`/tickets/${ticket.id}`} className="block hover:bg-gray-50">
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <p className="text-sm font-medium text-indigo-600 truncate">{ticket.ticket_uid}</p>
                        <div className="ml-2">{getStatusBadge(ticket.status)}</div>
                        <div className="ml-2">{getPriorityBadge(ticket.priority)}</div>
                      </div>
                      <div className="text-sm text-gray-500">
                        <time>{formatDate(ticket.created_at)}</time>
                      </div>
                    </div>
                    <div className="mt-2 sm:flex sm:justify-between">
                      <div className="sm:flex">
                        <p className="flex items-center text-sm text-gray-800">
                          {ticket.subject}
                        </p>
                        <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                          {ticket.tracking_number}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                        <p>
                          {ticket.assigned_to_name ? (
                            <span>Assigned to: {ticket.assigned_to_name}</span>
                          ) : (
                            <span className="text-red-600">Unassigned</span>
                          )}
                        </p>
                      </div>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500">
                      <p>{ticket.description.substring(0, 100)}{ticket.description.length > 100 ? '...' : ''}</p>
                    </div>
                  </div>
                </Link>
              </li>
            ))
          ) : (
            <li>
              <div className="px-4 py-12 text-center">
                <p className="text-gray-500">No tickets found</p>
              </div>
            </li>
          )}
        </ul>
      </div>

      {/* Pagination would go here in a real implementation */}
    </div>
  );
};

export default TicketList;