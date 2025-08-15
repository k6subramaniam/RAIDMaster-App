import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { PageType } from '../../App';

interface SlideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

const SlideMenu: React.FC<SlideMenuProps> = ({ isOpen, onClose, currentPage, onNavigate }) => {
  const menuItems = [
    { id: 'home' as PageType, label: 'Dashboard', icon: '🏠', color: 'from-blue-500 to-blue-600' },
    { id: 'list' as PageType, label: 'RAID Items', icon: '📋', color: 'from-purple-500 to-purple-600' },
    { id: 'analytics' as PageType, label: 'Analytics', icon: '📊', color: 'from-green-500 to-green-600' },
    { id: 'profile' as PageType, label: 'Profile', icon: '👤', color: 'from-orange-500 to-orange-600' }
  ];

  const quickActions = [
    { label: 'Settings', icon: '⚙️' },
    { label: 'Help', icon: '❓' },
    { label: 'About', icon: 'ℹ️' }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed left-0 top-0 bottom-0 w-[280px] bg-gray-900 z-50 shadow-2xl"
          initial={{ x: -280 }}
          animate={{ x: 0 }}
          exit={{ x: -280 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {/* Header */}
          <div className="p-6 bg-gradient-to-br from-orange-500 to-orange-600">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-white">RAIDMaster</h2>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                👤
              </div>
              <div>
                <p className="text-white font-medium">John Doe</p>
                <p className="text-white/70 text-sm">Administrator</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="p-4 space-y-2">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                  currentPage === item.id
                    ? 'bg-gradient-to-r ' + item.color + ' text-white shadow-lg'
                    : 'hover:bg-white/5 text-gray-300'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-2xl">{item.icon}</span>
                <span className="font-medium">{item.label}</span>
                {currentPage === item.id && (
                  <motion.div
                    className="ml-auto w-2 h-2 bg-white rounded-full"
                    layoutId="menu-indicator"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </nav>

          {/* Divider */}
          <div className="mx-6 border-t border-white/10"></div>

          {/* Quick Actions */}
          <div className="p-4 space-y-2">
            {quickActions.map((action, index) => (
              <motion.button
                key={action.label}
                className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 text-gray-400 transition-all"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="text-xl">{action.icon}</span>
                <span className="text-sm">{action.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Footer */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/20">
            <p className="text-center text-xs text-gray-500">Version 2.0.0</p>
            <p className="text-center text-xs text-gray-600 mt-1">© 2024 RAIDMaster</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SlideMenu;