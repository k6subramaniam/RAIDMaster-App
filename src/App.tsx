import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import RAIDForm from './components/RAIDForm';
import GovernanceGuide from './components/GovernanceGuide';
import Reports from './components/Reports';
import AIConfiguration from './components/AIConfiguration';
import ItemDetail from './components/ItemDetail';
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
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar 
        currentView={currentView} 
        setCurrentView={setCurrentView}
        onToggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
      />

      {/* Main Content */}
      <div className="flex-1 ml-[280px] overflow-auto">
        <div className="p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default App;