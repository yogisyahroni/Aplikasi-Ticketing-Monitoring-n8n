import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  TicketIcon, 
  ChatBubbleLeftRightIcon, 
  Cog6ToothIcon,
  ArrowRightOnRectangleIcon,
  Bars3Icon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  
  // Mock user data - in a real app, this would come from context or state
  const user = {
    name: 'Admin User',
    role: 'admin'
  };

  // Navigation items for agents
  const agentNavigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Tickets', href: '/tickets', icon: TicketIcon },
    { name: 'Broadcast Logs', href: '/broadcasts', icon: ChatBubbleLeftRightIcon },
  ];
  
  // Navigation items for admins (includes admin panel)
  const adminNavigation = [
    { name: 'Dashboard', href: '/', icon: HomeIcon },
    { name: 'Tickets', href: '/tickets', icon: TicketIcon },
    { name: 'Broadcast Logs', href: '/broadcasts', icon: ChatBubbleLeftRightIcon },
    { name: 'Admin Panel', href: '/admin', icon: Cog6ToothIcon },
  ];

  // Determine which navigation to use based on user role
  const navigation = user.role === 'admin' ? adminNavigation : agentNavigation;

  const handleLogout = () => {
    // In a real app, this would clear the token and redirect to login
    console.log('Logging out...');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          <div 
            className="fixed inset-0 bg-gray-600 bg-opacity-75"
            onClick={() => setSidebarOpen(false)}
          ></div>
          <div className="relative flex w-64 flex-1 max-w-xs">
            <div className="flex h-full w-full flex-col bg-indigo-700">
              <div className="flex flex-shrink-0 items-center border-b border-indigo-800 px-4 py-5">
                <h1 className="text-white text-xl font-bold">Ticketing & Monitoring</h1>
              </div>
              <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
                <nav className="flex-1 space-y-1 px-2">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`${
                        location.pathname === item.href
                          ? 'bg-indigo-800 text-white'
                          : 'text-indigo-100 hover:bg-indigo-600 hover:text-white'
                      } group flex items-center px-2 py-2 text-base font-medium rounded-md`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon className="text-indigo-300 mr-4 h-6 w-6" />
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </div>
              <div className="border-t border-indigo-800 pt-4 pb-3">
                <div className="px-5 flex items-center">
                  <div className="text-base font-medium text-indigo-200">{user.name}</div>
                  <div className="ml-3 text-sm text-indigo-300">{user.role}</div>
                </div>
                <div className="mt-3 px-2 space-y-1">
                  <button
                    onClick={handleLogout}
                    className="text-indigo-100 hover:bg-indigo-600 hover:text-white group flex items-center px-2 py-2 text-base font-medium rounded-md w-full text-left"
                  >
                    <ArrowRightOnRectangleIcon className="text-indigo-300 mr-4 h-6 w-6" />
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Static sidebar for desktop */}
      <div className="hidden md:fixed md:inset-y-0 md:flex md:w-64 md:flex-col">
        <div className="flex min-h-0 flex-1 flex-col bg-indigo-700">
          <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
            <div className="flex flex-shrink-0 items-center px-4">
              <h1 className="text-white text-xl font-bold">Ticketing & Monitoring</h1>
            </div>
            <nav className="mt-5 flex-1 space-y-1 px-2">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`${
                    location.pathname === item.href
                      ? 'bg-indigo-800 text-white'
                      : 'text-indigo-100 hover:bg-indigo-600 hover:text-white'
                  } group flex items-center px-2 py-2 text-sm font-medium rounded-md`}
                >
                  <item.icon className="text-indigo-300 mr-3 h-6 w-6" />
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>
          <div className="border-t border-indigo-800 pt-4 pb-3">
            <div className="px-5 flex items-center">
              <div className="text-sm font-medium text-indigo-200">{user.name}</div>
              <div className="ml-3 text-xs text-indigo-300">{user.role}</div>
            </div>
            <div className="mt-3 px-2 space-y-1">
              <button
                onClick={handleLogout}
                className="text-indigo-100 hover:bg-indigo-600 hover:text-white group flex items-center px-2 py-2 text-sm font-medium rounded-md w-full text-left"
              >
                <ArrowRightOnRectangleIcon className="text-indigo-300 mr-3 h-6 w-6" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col md:pl-64">
        <header className="sticky top-0 z-10 bg-white shadow">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6 md:px-8">
            <div className="flex items-center">
              <button
                type="button"
                className="mr-3 rounded-md bg-indigo-600 text-white p-2 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 md:hidden"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                <span className="sr-only">Open sidebar</span>
                {sidebarOpen ? (
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
              <h1 className="text-xl font-semibold text-gray-900">
                {location.pathname === '/' && 'Dashboard'}
                {location.pathname === '/tickets' && 'Ticket Management'}
                {location.pathname === '/broadcasts' && 'Broadcast Logs'}
                {location.pathname === '/admin' && 'Admin Panel'}
                {location.pathname.startsWith('/tickets/') && 'Ticket Details'}
              </h1>
            </div>
            <div className="flex items-center">
              <span className="text-sm font-medium text-gray-700 mr-4">Welcome, {user.name}</span>
            </div>
          </div>
        </header>

        <main className="flex-1">
          <div className="py-6">
            <div className="mx-auto px-4 sm:px-6 md:px-8">
              <Outlet />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;