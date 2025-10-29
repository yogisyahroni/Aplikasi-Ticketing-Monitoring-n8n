import React from 'react';
import { Link } from 'react-router-dom';

const TicketCard = ({ ticket }) => {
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
    return new Date(dateString).toLocaleDateString();
  };

  return (
    <Link to={`/tickets/${ticket.id}`} className="block hover:bg-gray-50 transition duration-150 ease-in-out">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <h3 className="text-lg font-medium text-indigo-600 truncate">{ticket.ticket_uid}</h3>
              <div className="ml-2">{getStatusBadge(ticket.status)}</div>
              <div className="ml-2">{getPriorityBadge(ticket.priority)}</div>
            </div>
            <div className="text-sm text-gray-500">
              {formatDate(ticket.created_at)}
            </div>
          </div>
          <div className="mt-4">
            <h4 className="text-md font-semibold text-gray-900">{ticket.subject}</h4>
            <p className="mt-1 text-sm text-gray-600 line-clamp-2">
              {ticket.description}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
            <div>
              {ticket.tracking_number && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  {ticket.tracking_number}
                </span>
              )}
            </div>
            <div>
              {ticket.assigned_to_name ? (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                  {ticket.assigned_to_name}
                </span>
              ) : (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                  Unassigned
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default TicketCard;