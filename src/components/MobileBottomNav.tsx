import React from 'react';
import { motion } from 'framer-motion';
import { Home, BarChart3, Brain, Users, Grid3x3 } from 'lucide-react';

interface MobileBottomNavProps {
  currentView: string;
  setCurrentView: (view: string) => void;
}

const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentView, setCurrentView }) => {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'ai-triage', label: 'AI', icon: Brain },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'workflow', label: 'More', icon: Grid3x3 }
  ];

  return (
    <motion.div 
      className="bottom-nav lg:hidden"
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
    >
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.id;
        
        return (
          <motion.button
            key={item.id}
            onClick={() => setCurrentView(item.id)}
            className={`bottom-nav-item ${isActive ? 'active' : ''}`}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div
              animate={{ 
                scale: isActive ? 1.1 : 1,
                rotate: isActive ? [0, -10, 10, -10, 0] : 0
              }}
              transition={{ duration: 0.3 }}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[#ef9248]' : 'text-gray-400'}`} />
            </motion.div>
            <span className={`text-xs ${isActive ? 'text-[#ef9248]' : 'text-gray-400'}`}>
              {item.label}
            </span>
            {isActive && (
              <motion.div
                className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#ef9248] to-transparent"
                layoutId="activeTab"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </motion.button>
        );
      })}
    </motion.div>
  );
};

export default MobileBottomNav;