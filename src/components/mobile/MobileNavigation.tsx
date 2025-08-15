import React from 'react';
import { motion } from 'framer-motion';
import { Home, List, BarChart3, User } from 'lucide-react';

interface MobileNavigationProps {
  currentView: string;
  onNavigate: (view: any) => void;
}

const MobileNavigation: React.FC<MobileNavigationProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'list', label: 'Items', icon: List },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <nav className="nav-rail">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        
        return (
          <motion.button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`nav-item ${isActive ? 'active' : ''}`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={isActive ? { scale: [1, 1.2, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              <Icon size={20} />
            </motion.div>
            <span className="text-micro">{item.label}</span>
          </motion.button>
        );
      })}
    </nav>
  );
};

export default MobileNavigation;