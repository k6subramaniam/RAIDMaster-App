import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useAnimation, PanInfo } from 'framer-motion';
import MobileLayout from './components/mobile/MobileLayout';
import MobileHeader from './components/mobile/MobileHeader';
import MobileNavigation from './components/mobile/MobileNavigation';
import MobileDashboard from './components/mobile/MobileDashboard';
import MobileRAIDList from './components/mobile/MobileRAIDList';
import MobileRAIDDetail from './components/mobile/MobileRAIDDetail';
import MobileCreateRAID from './components/mobile/MobileCreateRAID';
import MobileAnalytics from './components/mobile/MobileAnalytics';
import { useRAIDStore } from './store/raidStore';
import type { RAIDItem } from './types';
import './index.css';

// View types
type ViewType = 'dashboard' | 'list' | 'analytics' | 'create' | 'profile';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [selectedItem, setSelectedItem] = useState<RAIDItem | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const controls = useAnimation();
  const { items } = useRAIDStore();

  // Handle view navigation with animations
  const navigateTo = useCallback((view: ViewType) => {
    setCurrentView(view);
    setSelectedItem(null);
    setIsMenuOpen(false);
  }, []);

  // Handle item selection
  const selectItem = useCallback((item: RAIDItem) => {
    setSelectedItem(item);
  }, []);

  // Handle back navigation
  const handleBack = useCallback(() => {
    if (selectedItem) {
      setSelectedItem(null);
    } else if (currentView !== 'dashboard') {
      setCurrentView('dashboard');
    }
  }, [selectedItem, currentView]);

  // Android back button handling
  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      e.preventDefault();
      handleBack();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [handleBack]);

  // Pull to refresh handling
  const handleRefresh = useCallback(async () => {
    await controls.start({
      rotate: 360,
      transition: { duration: 1 }
    });
    // Simulate refresh - replace with actual data fetching
    setTimeout(() => {
      setPullDistance(0);
      controls.set({ rotate: 0 });
    }, 1000);
  }, [controls]);

  // Main content renderer
  const renderContent = () => {
    // Show detail view if item is selected
    if (selectedItem) {
      return (
        <MobileRAIDDetail
          item={selectedItem}
          onBack={() => setSelectedItem(null)}
          onEdit={(item) => console.log('Edit:', item)}
        />
      );
    }

    // Show main views
    switch (currentView) {
      case 'dashboard':
        return <MobileDashboard onSelectItem={selectItem} items={items} />;
      case 'list':
        return <MobileRAIDList items={items} onSelectItem={selectItem} />;
      case 'analytics':
        return <MobileAnalytics items={items} />;
      case 'create':
        return <MobileCreateRAID onClose={() => setCurrentView('dashboard')} />;
      case 'profile':
        return (
          <div className="p-4">
            <h2 className="text-title mb-4">Profile</h2>
            <div className="glass p-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-2xl font-bold">
                  JD
                </div>
                <div>
                  <h3 className="text-heading">John Doe</h3>
                  <p className="text-caption">Administrator</p>
                </div>
              </div>
              <div className="space-y-4">
                <button className="btn btn-secondary w-full">Settings</button>
                <button className="btn btn-ghost w-full">Sign Out</button>
              </div>
            </div>
          </div>
        );
      default:
        return <MobileDashboard onSelectItem={selectItem} items={items} />;
    }
  };

  return (
    <MobileLayout>
      {/* Header */}
      <MobileHeader
        title={selectedItem ? selectedItem.title : currentView.charAt(0).toUpperCase() + currentView.slice(1)}
        onMenuToggle={() => setIsMenuOpen(!isMenuOpen)}
        onBack={selectedItem ? handleBack : undefined}
        showBackButton={!!selectedItem || currentView !== 'dashboard'}
      />

      {/* Main Content Area */}
      <motion.main
        className="flex-1 scroll-container relative"
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (window.scrollY === 0) {
            setPullDistance(0);
          }
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          if (window.scrollY === 0 && touch.clientY > 0) {
            const distance = Math.min(touch.clientY / 3, 100);
            setPullDistance(distance);
          }
        }}
        onTouchEnd={() => {
          if (pullDistance > 80) {
            handleRefresh();
          } else {
            setPullDistance(0);
          }
        }}
      >
        {/* Pull to Refresh Indicator */}
        <AnimatePresence>
          {pullDistance > 20 && (
            <motion.div
              className="pull-indicator visible"
              style={{ top: pullDistance - 40 }}
              animate={controls}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M21 10C21 10 18.995 7.26822 17.3662 5.63824C15.7373 4.00827 13 2 13 2M21 10V4M21 10H15M3 14C3 14 5.00498 16.7318 6.63384 18.3618C8.26269 19.9917 11 22 11 22M3 14H9M3 14V20"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Page Content with Transitions */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedItem?.id || currentView}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ 
              duration: 0.3,
              ease: [0.4, 0, 0.2, 1]
            }}
            style={{ paddingTop: pullDistance / 2 }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </motion.main>

      {/* Bottom Navigation */}
      {!selectedItem && (
        <MobileNavigation
          currentView={currentView}
          onNavigate={navigateTo}
        />
      )}

      {/* Floating Action Button */}
      <AnimatePresence>
        {currentView !== 'create' && !selectedItem && (
          <motion.button
            className="fab"
            onClick={() => navigateTo('create')}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0, rotate: 180 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            whileTap={{ scale: 0.9 }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-[1100]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              className="fixed left-0 top-0 bottom-0 w-80 bg-[var(--bg-elevated)] z-[1200] safe-top"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="p-6">
                <h2 className="text-title mb-6">Menu</h2>
                <nav className="space-y-2">
                  {[
                    { id: 'dashboard', label: 'Dashboard', icon: '🏠' },
                    { id: 'list', label: 'RAID Items', icon: '📋' },
                    { id: 'analytics', label: 'Analytics', icon: '📊' },
                    { id: 'profile', label: 'Profile', icon: '👤' },
                  ].map(item => (
                    <button
                      key={item.id}
                      onClick={() => {
                        navigateTo(item.id as ViewType);
                        setIsMenuOpen(false);
                      }}
                      className={`w-full text-left p-4 rounded-xl transition-all ${
                        currentView === item.id 
                          ? 'bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-white' 
                          : 'hover:bg-[var(--bg-hover)]'
                      }`}
                    >
                      <span className="mr-3 text-xl">{item.icon}</span>
                      {item.label}
                    </button>
                  ))}
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </MobileLayout>
  );
}

export default App;