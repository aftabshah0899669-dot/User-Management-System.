import React from 'react';
import UserManagement from './components/UserManagement';
import { Layout } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
            <div className="bg-indigo-600 text-white p-1.5 rounded-lg">
              <Layout className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-gray-900">Admin<span className="text-indigo-600">Dash</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <a href="#" className="text-gray-900">Users</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Analytics</a>
            <a href="#" className="hover:text-gray-900 transition-colors">Settings</a>
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full border border-indigo-100">v2.0.1</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-500 mt-1">View and manage user accounts and their associated content.</p>
        </div>
        
        <UserManagement />
      </main>
      
      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8 flex justify-between items-center text-xs text-gray-500">
          <p>&copy; 2025 User Management System. Assignment 2.</p>
          <p>Powered by React & JSONPlaceholder</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
