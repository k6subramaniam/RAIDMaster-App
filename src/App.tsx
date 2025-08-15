import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import RAIDForm from './components/RAIDForm';
import GovernanceGuide from './components/GovernanceGuide';
import Reports from './components/Reports';
import AIConfiguration from './components/AIConfiguration';
import ItemDetail from './components/ItemDetail';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import AITriage from './components/AITriage';
import WorkflowAutomation from './components/WorkflowAutomation';
import IntegrationHub from './components/IntegrationHub';
import TeamCollaboration from './components/TeamCollaboration';
import PermissionManager from './components/PermissionManager';
import './index.css';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Toggle theme function
  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const renderContent = () => {
    if (selectedItem) {
      return <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />;
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard onSelectItem={setSelectedItem} />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'ai-triage':
        return <AITriage />;
      case 'workflow':
        return <WorkflowAutomation />;
      case 'integrations':
        return <IntegrationHub />;
      case 'team':
        return <TeamCollaboration />;
      case 'permissions':
        return <PermissionManager />;
      case 'new-raid':
        return <RAIDForm onClose={() => setCurrentView('dashboard')} />;
      case 'governance':
        return <GovernanceGuide />;
      case 'reports':
        return <Reports />;
      case 'ai-config':
        return <AIConfiguration />;
      default:
        return <Dashboard onSelectItem={setSelectedItem} />;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        onToggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
      />

      {/* Main Content */}
      <div className="flex-1 ml-[280px] overflow-auto">
        <div className="p-6 max-w-[1600px] mx-auto">
          {renderContent()}
        </div>
      </div>

      {/* Mobile Overlay for Sidebar */}
      <div className="lg:hidden fixed inset-0 z-50 hidden" id="mobile-overlay">
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="absolute left-0 top-0 h-full w-[280px] bg-background-secondary">
          <Sidebar 
            currentView={currentView} 
            setCurrentView={setCurrentView}
            onToggleTheme={toggleTheme}
            isDarkMode={isDarkMode}
          />
        </div>
      </div>
    </div>
  );
}

export default App;