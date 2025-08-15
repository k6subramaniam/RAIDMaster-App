import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import './index.css';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  return (
    <div className="min-h-screen bg-background" style={{ backgroundColor: '#F0F3FA' }}>
      {/* Header Navigation */}
      <nav className="bg-white shadow-sm border-b border-border sticky top-0 z-50">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-4">
              {/* Mobile menu button */}
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 rounded-md text-text hover:bg-background transition-colors"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d={sidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                  />
                </svg>
              </button>
              
              {/* Logo and Title */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-primary">RAIDMaster</h1>
                  <p className="text-xs text-text-secondary hidden sm:block">
                    Professional RAID Management System
                  </p>
                </div>
              </div>
            </div>
            
            {/* Header Actions */}
            <div className="flex items-center gap-4">
              {/* Notification Bell */}
              <button className="p-2 rounded-lg hover:bg-background transition-colors relative">
                <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" 
                  />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
              </button>
              
              {/* User Avatar */}
              <div className="flex items-center gap-2">
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-medium text-text">John Doe</p>
                  <p className="text-xs text-text-secondary">Project Manager</p>
                </div>
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">JD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 bg-white border-r border-border min-h-[calc(100vh-4rem)]">
          <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
        </aside>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-40 flex">
            <div 
              className="fixed inset-0 bg-black bg-opacity-25" 
              onClick={() => setSidebarOpen(false)}
            ></div>
            <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
              <div className="absolute top-0 right-0 -mr-12 pt-2">
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="ml-1 flex items-center justify-center h-10 w-10 rounded-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
                >
                  <span className="sr-only">Close sidebar</span>
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <div className="animate-fadeIn">
            {currentView === 'dashboard' && <Dashboard />}
            {currentView === 'items' && (
              <div className="card">
                <h2 className="text-xl font-semibold text-primary mb-4">All RAID Items</h2>
                <p className="text-text-secondary">Comprehensive list of all RAID items will be displayed here.</p>
              </div>
            )}
            {currentView === 'analytics' && (
              <div className="card">
                <h2 className="text-xl font-semibold text-primary mb-4">Analytics & Insights</h2>
                <p className="text-text-secondary">AI-powered analytics and insights will be displayed here.</p>
              </div>
            )}
            {currentView === 'governance' && (
              <div className="card">
                <h2 className="text-xl font-semibold text-primary mb-4">Governance Standards</h2>
                <p className="text-text-secondary">Decision authority matrix and escalation paths will be displayed here.</p>
              </div>
            )}
            {currentView === 'settings' && (
              <div className="card">
                <h2 className="text-xl font-semibold text-primary mb-4">Settings</h2>
                <p className="text-text-secondary">Application settings and preferences will be displayed here.</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;