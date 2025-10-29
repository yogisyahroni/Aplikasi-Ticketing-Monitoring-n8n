import React, { useState, useEffect } from 'react';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/outline';

const BroadcastLogs = () => {
  // Mock data - in a real app, this would come from an API
  const [broadcastLogs, setBroadcastLogs] = useState([
    { id: 1, tracking_number: 'LOG20241030001', consignee_phone: '+6281234567890', status: 'success', message_content: 'Paket Anda sedang dalam perjalanan', error_message: null, broadcast_at: '2024-10-30T08:30:00Z' },
    { id: 2, tracking_number: 'LOG20241030002', consignee_phone: '+6281234567891', status: 'failed', message_content: 'Paket Anda sedang dalam perjalanan', error_message: 'Nomor tidak terdaftar WA', broadcast_at: '2024-10-30T08:32:00Z' },
    { id: 3, tracking_number: 'LOG20241030003', consignee_phone: '+6281234567892', status: 'pending', message_content: 'Paket Anda sedang dalam perjalanan', error_message: null, broadcast_at: '2024-10-30T08:35:00Z' },
    { id: 4, tracking_number: 'LOG20241030004', consignee_phone: '+6281234567893', status: 'success', message_content: 'Paket Anda sedang dalam perjalanan', error_message: null, broadcast_at: '2024-10-30T08:37:00Z' },
    { id: 5, tracking_number: 'LOG20241030005', consignee_phone: '+6281234567894', status: 'success', message_content: 'Paket Anda sedang dalam perjalanan', error_message: null, broadcast_at: '2024-10-30T08:40:00Z' },
    { id: 6, tracking_number: 'LOG20241030006', consignee_phone: '+6281234567895', status: 'failed', message_content: 'Paket Anda sedang dalam perjalanan', error_message: 'Kuota WA terbatas', broadcast_at: '2024-10-30T08:42:00Z' },
  ]);
  
  const [filteredLogs, setFilteredLogs] = useState(broadcastLogs);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [phoneFilter, setPhoneFilter] = useState('');
  const [trackingFilter, setTrackingFilter] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  // Filter logs based on search and filter criteria
  useEffect(() => {
    let result = broadcastLogs;
    
    if (searchTerm) {
      result = result.filter(log => 
        log.tracking_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        log.consignee_phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (log.error_message && log.error_message.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    if (statusFilter !== 'all') {
      result = result.filter(log => log.status === statusFilter);
    }
    
    if (phoneFilter) {
      result = result.filter(log => log.consignee_phone.includes(phoneFilter));
    }
    
    if (trackingFilter) {
      result = result.filter(log => log.tracking_number.includes(trackingFilter));
    }
    
    setFilteredLogs(result);
  }, [searchTerm, statusFilter, phoneFilter, trackingFilter, broadcastLogs]);

  // Format status with color
  const getStatusBadge = (status) => {
    switch (status) {
      case 'success':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Success</span>;
      case 'failed':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Failed</span>;
      case 'pending':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Pending</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">{status}</span>;
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Broadcast Logs</h2>
        
        <div className="mt-4 md:mt-0 flex space-x-2">
          <div className="relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 pr-12 py-2 sm:text-sm border-gray-300 rounded-md"
              placeholder="Search..."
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
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
              <select
                id="status"
                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                <option value="success">Success</option>
                <option value="failed">Failed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
            
            <div>
              <label htmlFor="tracking" className="block text-sm font-medium text-gray-700">Tracking Number</label>
              <input
                type="text"
                id="tracking"
                className="mt-1 block w-full pl-3 pr-12 py-2 sm:text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="LOG2024..."
                value={trackingFilter}
                onChange={(e) => setTrackingFilter(e.target.value)}
              />
            </div>
            
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input
                type="text"
                id="phone"
                className="mt-1 block w-full pl-3 pr-12 py-2 sm:text-sm border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="+628..."
                value={phoneFilter}
                onChange={(e) => setPhoneFilter(e.target.value)}
              />
            </div>
          </div>
        </div>
      )}

      {/* Broadcast Logs Table */}
      <div className="bg-white shadow overflow-hidden sm:rounded-md">
        <ul className="divide-y divide-gray-200">
          {filteredLogs.length > 0 ? (
            filteredLogs.map((log) => (
              <li key={log.id}>
                <div className="px-4 py-4 sm:px-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <p className="text-sm font-medium text-indigo-600 truncate">{log.tracking_number}</p>
                      <div className="ml-2">{getStatusBadge(log.status)}</div>
                    </div>
                    <div className="text-sm text-gray-500">
                      <time>{formatDate(log.broadcast_at)}</time>
                    </div>
                  </div>
                  <div className="mt-2 sm:flex sm:justify-between">
                    <div className="sm:flex">
                      <p className="flex items-center text-sm text-gray-800">
                        {log.consignee_phone}
                      </p>
                      <p className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0 sm:ml-6">
                        {log.message_content}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                      {log.status === 'failed' && log.error_message && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          Error: {log.error_message}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li>
              <div className="px-4 py-12 text-center">
                <p className="text-gray-500">No broadcast logs found</p>
              </div>
            </li>
          )}
        </ul>
      </div>

      {/* Pagination would go here in a real implementation */}
    </div>
  );
};

export default BroadcastLogs;