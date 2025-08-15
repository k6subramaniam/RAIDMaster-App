import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Home, BarChart3, Brain, Users, Shield, Plus, X, Settings, Bell } from 'lucide-react';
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
import MobileBottomNav from './components/MobileBottomNav';
import './index.css';

// Page transition variants
const pageVariants = {
  initial: { 
    opacity: 0, 
    x: '100%',
    scale: 0.95
  },
  in: { 
    opacity: 1, 
    x: 0,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: [0.4, 0, 0.2, 1]
    }
  },
  out: { 
    opacity: 0, 
    x: '-100%',
    scale: 0.95,
    transition: {
      duration: 0.35,
      ease: [0.4, 0, 0.2, 1]
    }
  }
};

// Swipe gesture config
const swipeConfidenceThreshold = 10000;
const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity;
};

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showFab, setShowFab] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const mainContentRef = useRef<HTMLDivElement>(null);

  // Hide/show FAB on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (mainContentRef.current) {
        const currentScrollY = mainContentRef.current.scrollTop;
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setShowFab(false);
        } else {
          setShowFab(true);
        }
        setLastScrollY(currentScrollY);
      }
    };

    const content = mainContentRef.current;
    if (content) {
      content.addEventListener('scroll', handleScroll, { passive: true });
      return () => content.removeEventListener('scroll', handleScroll);
    }
  }, [lastScrollY]);

  // Close sidebar when view changes on mobile
  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, [currentView]);

  // Handle back button on mobile
  useEffect(() => {
    const handlePopState = () => {
      if (selectedItem) {
        setSelectedItem(null);
      } else if (currentView !== 'dashboard') {
        setCurrentView('dashboard');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentView, selectedItem]);

  const renderContent = () => {
    if (selectedItem) {
      return (
        <motion.div
          key="item-detail"
          variants={pageVariants}
          initial="initial"
          animate="in"
          exit="out"
        >
          <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />
        </motion.div>
      );
    }

    switch (currentView) {
      case 'dashboard':
        return (
          <motion.div
            key="dashboard"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <Dashboard onSelectItem={setSelectedItem} />
          </motion.div>
        );
      case 'analytics':
        return (
          <motion.div
            key="analytics"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <AnalyticsDashboard />
          </motion.div>
        );
      case 'ai-triage':
        return (
          <motion.div
            key="ai-triage"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <AITriage />
          </motion.div>
        );
      case 'workflow':
        return (
          <motion.div
            key="workflow"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <WorkflowAutomation />
          </motion.div>
        );
      case 'integrations':
        return (
          <motion.div
            key="integrations"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <IntegrationHub />
          </motion.div>
        );
      case 'team':
        return (
          <motion.div
            key="team"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <TeamCollaboration />
          </motion.div>
        );
      case 'permissions':
        return (
          <motion.div
            key="permissions"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <PermissionManager />
          </motion.div>
        );
      case 'new-raid':
        return (
          <motion.div
            key="new-raid"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <RAIDForm onClose={() => setCurrentView('dashboard')} />
          </motion.div>
        );
      case 'governance':
        return (
          <motion.div
            key="governance"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <GovernanceGuide />
          </motion.div>
        );
      case 'reports':
        return (
          <motion.div
            key="reports"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <Reports />
          </motion.div>
        );
      case 'ai-config':
        return (
          <motion.div
            key="ai-config"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <AIConfiguration />
          </motion.div>
        );
      default:
        return (
          <motion.div
            key="default"
            variants={pageVariants}
            initial="initial"
            animate="in"
            exit="out"
          >
            <Dashboard onSelectItem={setSelectedItem} />
          </motion.div>
        );
    }
  };

  return (
    <div className="flex h-screen bg-[#0a0a0a] overflow-hidden">
      {/* Mobile Header */}
      <motion.div 
        className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#141414]/95 backdrop-blur-lg border-b border-[#262626] z-50 flex items-center justify-between px-4"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      >
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors"
        >
          <Menu className="w-6 h-6 text-white" />
        </button>
        
        <motion.div 
          className="flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="w-8 h-8 bg-gradient-to-br from-[#ef9248] to-[#ff9f50] rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-black" />
          </div>
          <span className="font-bold text-white text-lg">RAIDMaster</span>
        </motion.div>
        
        <button
          onClick={() => setShowNotifications(!showNotifications)}
          className="p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors relative"
        >
          <Bell className="w-6 h-6 text-white" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#ef9248] rounded-full animate-pulse"></span>
        </button>
      </motion.div>

      {/* Sidebar with overlay */}
      <div 
        className={`sidebar-overlay ${isSidebarOpen ? 'visible' : ''} lg:hidden`}
        onClick={() => setIsSidebarOpen(false)}
      />
      
      <motion.div 
        className={`sidebar ${isSidebarOpen ? 'open' : ''}`}
        initial={false}
        animate={{ x: isSidebarOpen || window.innerWidth >= 1024 ? 0 : -300 }}
        transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        <Sidebar 
          currentView={currentView} 
          setCurrentView={setCurrentView}
          onToggleTheme={() => {}}
          isDarkMode={true}
        />
        {/* Close button for mobile sidebar */}
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="lg:hidden absolute top-4 right-4 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </motion.div>

      {/* Main Content with swipe gestures */}
      <motion.div 
        ref={mainContentRef}
        className="flex-1 lg:ml-[280px] overflow-auto pt-16 lg:pt-0 pb-20 lg:pb-0"
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={(e, { offset, velocity }) => {
          const swipe = swipePower(offset.x, velocity.x);
          
          if (swipe < -swipeConfidenceThreshold) {
            // Swipe left - next view
            const views = ['dashboard', 'analytics', 'ai-triage', 'team', 'workflow'];
            const currentIndex = views.indexOf(currentView);
            if (currentIndex < views.length - 1) {
              setCurrentView(views[currentIndex + 1]);
            }
          } else if (swipe > swipeConfidenceThreshold) {
            // Swipe right - previous view or open sidebar
            if (currentView === 'dashboard') {
              setIsSidebarOpen(true);
            } else {
              const views = ['dashboard', 'analytics', 'ai-triage', 'team', 'workflow'];
              const currentIndex = views.indexOf(currentView);
              if (currentIndex > 0) {
                setCurrentView(views[currentIndex - 1]);
              }
            }
          }
        }}
      >
        <div className="p-4 sm:p-6 max-w-[1600px] mx-auto">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav 
        currentView={currentView} 
        setCurrentView={setCurrentView} 
      />

      {/* Floating Action Button */}
      <AnimatePresence>
        {showFab && !selectedItem && (
          <motion.button
            className="fab lg:hidden"
            onClick={() => setCurrentView('new-raid')}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20 
            }}
            whileTap={{ scale: 0.9 }}
          >
            <Plus className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Notifications Panel */}
      <AnimatePresence>
        {showNotifications && (
          <motion.div
            className="fixed top-16 right-4 w-80 max-h-96 bg-[#1a1a1a] border border-[#262626] rounded-lg shadow-xl z-50 overflow-hidden"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="p-4 border-b border-[#262626]">
              <h3 className="font-semibold text-white">Notifications</h3>
            </div>
            <div className="max-h-80 overflow-auto">
              <div className="p-4 space-y-3">
                <div className="flex gap-3 p-3 bg-[#141414] rounded-lg">
                  <div className="w-2 h-2 bg-[#ef9248] rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm text-white">New high-priority risk identified</p>
                    <p className="text-xs text-gray-500 mt-1">2 minutes ago</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 bg-[#141414] rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm text-white">Issue resolved: API Integration</p>
                    <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 bg-[#141414] rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm text-white">Team member joined collaboration</p>
                    <p className="text-xs text-gray-500 mt-1">3 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;