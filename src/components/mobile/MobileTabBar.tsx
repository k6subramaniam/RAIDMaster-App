import React from 'react';
import { motion } from 'framer-motion';
import type { PageType } from '../../App';

interface MobileTabBarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

const MobileTabBar: React.FC<MobileTabBarProps> = ({ currentPage, onNavigate }) => {
  const tabs = [
    { id: 'home' as PageType, label: 'Home', icon: '🏠' },
    { id: 'list' as PageType, label: 'Items', icon: '📋' },
    { id: 'analytics' as PageType, label: 'Analytics', icon: '📊' },
    { id: 'profile' as PageType, label: 'Profile', icon: '👤' }
  ];

  return (
    <motion.div
      className="flex items-center justify-around bg-gray-900/95 backdrop-blur-xl border-t border-white/10 px-2 py-2 pb-safe"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {tabs.map((tab) => {
        const isActive = currentPage === tab.id;
        return (
          <motion.button
            key={tab.id}
            onClick={() => onNavigate(tab.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-all ${
              isActive ? 'bg-white/10' : ''
            }`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={isActive ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <span className="text-2xl">{tab.icon}</span>
              {isActive && (
                <motion.div
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-orange-500 rounded-full"
                  layoutId="tab-indicator"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </motion.div>
            <span className={`text-xs ${isActive ? 'text-orange-500' : 'text-gray-400'}`}>
              {tab.label}
            </span>
          </motion.button>
        );
      })}
    </motion.div>
  );
};

export default MobileTabBar;