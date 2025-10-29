import React, { useState, useEffect } from 'react';
import { ArrowPathIcon, UserIcon, ClockIcon, ChatBubbleLeftRightIcon } from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const TicketDetail = () => {
  // Mock ticket data - in a real app, this would come from an API using the ticket ID from the URL
  const [ticket, setTicket] = useState({
    id: 1,
    ticket_uid: 'CS-20241030-1001',
    tracking_number: 'LOG20241030001',
    customer_phone: '+6281234567890',
    subject: 'Delayed Package',
    description: 'Customer reports delayed delivery of package. The package was supposed to be delivered yesterday but still shows as in transit.',
    status: 'open',
    priority: 'high',
    assigned_to_name: 'John Doe',
    created_at: '2024-10-30T08:30:00Z',
    updated_at: '2024-10-30T09:15:00Z',
    closed_at: null
  });

  // Mock comments data
  const [comments, setComments] = useState([
    {
      id: 1,
      author_name: 'John Doe',
      comment_text: 'Initial review of the ticket. Customer reported delayed delivery. Checking with logistics team for more information.',
      is_internal_note: false,
      created_at: '2024-10-30T08:45:00Z'
    },
    {
      id: 2,
      author_name: 'System',
      comment_text: 'Status changed from open to pending',
      is_internal_note: true,
      created_at: '2024-10-30T09:00:00Z'
    },
    {
      id: 3,
      author_name: 'Logistics Team',
      comment_text: 'Package was delayed due to weather conditions. Has been rerouted and should arrive by tomorrow.',
      is_internal_note: false,
      created_at: '2024-10-30T09:15:00Z'
    }
  ]);

  // State for new comment
  const [newComment, setNewComment] = useState('');
  const [isInternalNote, setIsInternalNote] = useState(false);
  const [status, setStatus] = useState(ticket.status);
  const [priority, setPriority] = useState(ticket.priority);
  const [assignedTo, setAssignedTo] = useState(ticket.assigned_to_name);

  // Mock users for assignment
  const [users] = useState([
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Bob Johnson' },
    { id: 4, name: 'Alice Williams' }
  ]);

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

  // Handle adding a new comment
  const handleAddComment = (e) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    const commentToAdd = {
      id: comments.length + 1,
      author_name: 'Current User', // In a real app, this would be the logged-in user
      comment_text: newComment,
      is_internal_note: isInternalNote,
      created_at: new Date().toISOString()
    };
    
    setComments([...comments, commentToAdd]);
    setNewComment('');
    
    // In a real app, we would send this to the backend
    console.log('Adding comment:', commentToAdd);
  };

  // Handle updating ticket status
  const handleStatusChange = (e) => {
    const newStatus = e.target.value;
    setStatus(newStatus);
    
    // In a real app, we would update this on the backend
    console.log('Updating status to:', newStatus);
  };

  // Handle updating ticket priority
  const handlePriorityChange = (e) => {
    const newPriority = e.target.value;
    setPriority(newPriority);
    
    // In a real app, we would update this on the backend
    console.log('Updating priority to:', newPriority);
  };

  // Handle assigning ticket to a user
  const handleAssignChange = (e) => {
    const newAssignee = e.target.value;
    setAssignedTo(newAssignee === 'unassigned' ? null : newAssignee);
    
    // In a real app, we would update this on the backend
    console.log('Assigning to:', newAssignee);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Ticket #{ticket.ticket_uid}</h2>
        <Link
          to="/tickets"
          className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
        >
          <ArrowPathIcon className="h-5 w-5 mr-2" />
          Back to Tickets
        </Link>
      </div>

      {/* Ticket Details Card */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg leading-6 font-medium text-gray-900">{ticket.subject}</h3>
            <div className="flex space-x-2">
              {getStatusBadge(status)}
              {getPriorityBadge(priority)}
            </div>
          </div>
        </div>
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-500">Customer Information</h4>
              <dl className="mt-2 space-y-2">
                <div className="flex justify-between">
                  <dt className="text-sm font-medium text-gray-500">Tracking Number</dt>
                  <dd className="text-sm text-gray-900">{ticket.tracking_number}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm font-medium text-gray-500">Customer Phone</dt>
                  <dd className="text-sm text-gray-900">{ticket.customer_phone}</dd>
                </div>
              </dl>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-gray-500">Ticket Management</h4>
              <dl className="mt-2 space-y-2">
                <div className="flex justify-between">
                  <dt className="text-sm font-medium text-gray-500">Status</dt>
                  <dd>
                    <select
                      value={status}
                      onChange={handleStatusChange}
                      className="mt-1 block w-full pl-3 pr-10 py-1 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    >
                      <option value="open">Open</option>
                      <option value="pending">Pending</option>
                      <option value="on_hold">On Hold</option>
                      <option value="closed">Closed</option>
                    </select>
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm font-medium text-gray-500">Priority</dt>
                  <dd>
                    <select
                      value={priority}
                      onChange={handlePriorityChange}
                      className="mt-1 block w-full pl-3 pr-10 py-1 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-sm font-medium text-gray-500">Assigned To</dt>
                  <dd>
                    <select
                      value={assignedTo || 'unassigned'}
                      onChange={handleAssignChange}
                      className="mt-1 block w-full pl-3 pr-10 py-1 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                    >
                      <option value="unassigned">Unassigned</option>
                      {users.map(user => (
                        <option key={user.id} value={user.name}>{user.name}</option>
                      ))}
                    </select>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
          
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-500">Description</h4>
            <div className="mt-2 text-sm text-gray-900">
              {ticket.description}
            </div>
          </div>
          
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-500">
            <div className="flex items-center">
              <ClockIcon className="h-4 w-4 mr-1" />
              <span>Created: {formatDate(ticket.created_at)}</span>
            </div>
            <div className="flex items-center">
              <ClockIcon className="h-4 w-4 mr-1" />
              <span>Updated: {formatDate(ticket.updated_at)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
          <h3 className="text-lg leading-6 font-medium text-gray-900">Comments & Updates</h3>
        </div>
        <div className="divide-y divide-gray-200">
          {comments.map((comment) => (
            <div key={comment.id} className="px-4 py-4 sm:px-6">
              <div className="flex space-x-3">
                <div className="flex-shrink-0">
                  <UserIcon className="h-8 w-8 text-gray-400" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-gray-900">
                    {comment.author_name}
                    {comment.is_internal_note && (
                      <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        Internal Note
                      </span>
                    )}
                  </p>
                  <p className="text-sm text-gray-500">
                    <time>{formatDate(comment.created_at)}</time>
                  </p>
                  <p className="mt-2 text-sm text-gray-800">{comment.comment_text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Add Comment Form */}
        <div className="bg-gray-50 px-4 py-6 sm:px-6">
          <div className="flex space-x-3">
            <div className="flex-shrink-0">
              <UserIcon className="h-8 w-8 text-gray-400" />
            </div>
            <div className="min-w-0 flex-1">
              <form onSubmit={handleAddComment}>
                <div>
                  <label htmlFor="comment" className="sr-only">Comment</label>
                  <textarea
                    id="comment"
                    name="comment"
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="shadow-sm block w-full focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm border border-gray-300 rounded-md p-2"
                    placeholder="Leave a comment"
                  />
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center">
                    <input
                      id="is-internal-note"
                      name="is-internal-note"
                      type="checkbox"
                      checked={isInternalNote}
                      onChange={(e) => setIsInternalNote(e.target.checked)}
                      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                    />
                    <label htmlFor="is-internal-note" className="ml-2 block text-sm text-gray-900">
                      Internal Note
                    </label>
                  </div>
                  <div className="flex-shrink-0">
                    <button
                      type="submit"
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      <ChatBubbleLeftRightIcon className="h-5 w-5 mr-2" />
                      Add Comment
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetail;