import React from 'react';

const BroadcastLogItem = ({ log }) => {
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
    <div className="bg-white px-4 py-5 sm:px-6 border-b border-gray-200 hover:bg-gray-50 transition duration-150 ease-in-out">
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
  );
};

export default BroadcastLogItem;