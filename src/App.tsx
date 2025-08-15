import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import MobileContainer from './components/mobile/MobileContainer';
import SlideMenu from './components/mobile/SlideMenu';
import MobileTabBar from './components/mobile/MobileTabBar';
import HomePage from './components/pages/HomePage';
import RAIDListPage from './components/pages/RAIDListPage';
import CreateRAIDPage from './components/pages/CreateRAIDPage';
import AnalyticsPage from './components/pages/AnalyticsPage';
import ProfilePage from './components/pages/ProfilePage';
import RAIDDetailPage from './components/pages/RAIDDetailPage';
import { useRAIDStore } from './store/raidStore';
import type { RAIDItem } from './types';
import './index.css';

export type PageType = 'home' | 'list' | 'create' | 'analytics' | 'profile';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedItem, setSelectedItem] = useState<RAIDItem | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [pageHistory, setPageHistory] = useState<PageType[]>(['home']);
  const { items } = useRAIDStore();
  
  // Swipe to open menu
  const x = useMotionValue(0);
  const menuWidth = 280;
  const menuX = useTransform(x, [0, menuWidth], [0, 1]);

  // Handle page navigation with history
  const navigateToPage = (page: PageType) => {
    if (page !== currentPage) {
      setPageHistory(prev => [...prev, page]);
      setCurrentPage(page);
      setSelectedItem(null);
    }
    setIsMenuOpen(false);
  };

  // Handle back navigation
  const goBack = () => {
    if (selectedItem) {
      setSelectedItem(null);
    } else if (pageHistory.length > 1) {
      const newHistory = [...pageHistory];
      newHistory.pop();
      const previousPage = newHistory[newHistory.length - 1];
      setPageHistory(newHistory);
      setCurrentPage(previousPage);
    }
  };

  // Handle Android back button
  useEffect(() => {
    const handlePopState = (e: PopStateEvent) => {
      e.preventDefault();
      goBack();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [selectedItem, pageHistory]);

  // Handle swipe gestures
  const handleDragEnd = (event: any, info: PanInfo) => {
    const shouldOpen = info.offset.x > 100 || (info.offset.x > 0 && info.velocity.x > 500);
    const shouldClose = info.offset.x < -100 || (info.offset.x < 0 && info.velocity.x < -500);
    
    if (shouldOpen && !isMenuOpen) {
      setIsMenuOpen(true);
    } else if (shouldClose && isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  // Get current page title
  const getPageTitle = () => {
    if (selectedItem) return selectedItem.title;
    switch (currentPage) {
      case 'home': return 'Dashboard';
      case 'list': return 'RAID Items';
      case 'create': return 'New Item';
      case 'analytics': return 'Analytics';
      case 'profile': return 'Profile';
      default: return 'RAIDMaster';
    }
  };

  // Render current page content
  const renderPageContent = () => {
    if (selectedItem) {
      return (
        <RAIDDetailPage
          item={selectedItem}
          onBack={() => setSelectedItem(null)}
          onEdit={(item) => console.log('Edit:', item)}
        />
      );
    }

    const pageProps = {
      items,
      onSelectItem: setSelectedItem,
      onNavigate: navigateToPage
    };

    switch (currentPage) {
      case 'home':
        return <HomePage {...pageProps} />;
      case 'list':
        return <RAIDListPage {...pageProps} />;
      case 'create':
        return <CreateRAIDPage onClose={() => navigateToPage('home')} />;
      case 'analytics':
        return <AnalyticsPage items={items} />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <HomePage {...pageProps} />;
    }
  };

  return (
    <MobileContainer>
      {/* Slide-out Menu */}
      <SlideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        currentPage={currentPage}
        onNavigate={navigateToPage}
      />

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        className="flex flex-col h-full bg-black relative z-10"
        drag={isMenuOpen ? false : "x"}
        dragConstraints={{ left: 0, right: menuWidth }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        animate={{
          x: isMenuOpen ? menuWidth : 0,
          scale: isMenuOpen ? 0.95 : 1,
          borderRadius: isMenuOpen ? 20 : 0
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 30
        }}
        style={{
          boxShadow: isMenuOpen ? '0 0 40px rgba(0,0,0,0.5)' : 'none'
        }}
      >
        {/* Header */}
        <motion.header
          className="flex items-center justify-between px-5 py-4 bg-black/50 backdrop-blur-xl border-b border-white/10"
          initial={{ y: -60 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 250, damping: 25 }}
        >
          <div className="flex items-center gap-4">
            <button
              onClick={() => selectedItem ? goBack() : setIsMenuOpen(!isMenuOpen)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 active:bg-white/10 transition-colors"
            >
              {selectedItem ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M3 12H21M3 6H21M3 18H21" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              )}
            </button>
            <h1 className="text-lg font-semibold text-white">{getPageTitle()}</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 active:bg-white/10 transition-colors">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M21 21L16.5 16.5M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="white" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 active:bg-white/10 transition-colors relative">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M18 8C18 6.4087 17.36 4.88258 16.24 3.75736C15.11 2.63214 13.59 2 12 2C10.4087 2 8.88258 2.63214 7.75736 3.75736C6.63214 4.88258 6 6.4087 6 8C6 15 3 17 3 17H21C21 17 18 15 18 8Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M13.73 21C13.5542 21.3031 13.3019 21.5547 12.9982 21.7295C12.6946 21.9044 12.3504 21.9965 12 21.9965C11.6496 21.9965 11.3054 21.9044 11.0018 21.7295C10.6982 21.5547 10.4458 21.3031 10.27 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full"></span>
            </button>
          </div>
        </motion.header>

        {/* Page Content with Smooth Transitions */}
        <div className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedItem?.id || currentPage}
              className="h-full overflow-y-auto"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 25
              }}
            >
              {renderPageContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tab Bar */}
        {!selectedItem && currentPage !== 'create' && (
          <MobileTabBar
            currentPage={currentPage}
            onNavigate={navigateToPage}
          />
        )}

        {/* Floating Action Button */}
        <AnimatePresence>
          {!selectedItem && currentPage !== 'create' && (
            <motion.button
              className="fixed bottom-20 right-5 w-14 h-14 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-2xl z-30"
              onClick={() => navigateToPage('create')}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 5V19M5 12H19" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>
    </MobileContainer>
  );
}

export default App;