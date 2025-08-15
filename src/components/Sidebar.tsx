import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, BarChart3, Brain, Users, Shield, Plus, 
  FileText, Download, Settings, Workflow, Link,
  ShieldCheck, Moon, Sun, LogOut, User
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  onToggleTheme: () => void;
  isDarkMode: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, onToggleTheme, isDarkMode }) => {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: Home,
      badge: null
    },
    {
      id: 'analytics',
      label: 'Analytics',
      icon: BarChart3,
      badge: 'Pro'
    },
    {
      id: 'ai-triage',
      label: 'AI Triage',
      icon: Brain,
      badge: 'AI'
    },
    {
      id: 'team',
      label: 'Team Collaboration',
      icon: Users,
      badge: 'Live'
    },
    {
      id: 'workflow',
      label: 'Workflow Automation',
      icon: Workflow,
      badge: null
    },
    {
      id: 'integrations',
      label: 'Integration Hub',
      icon: Link,
      badge: null
    },
    {
      id: 'permissions',
      label: 'Permissions',
      icon: ShieldCheck,
      badge: 'Secure'
    },
    {
      id: 'new-raid',
      label: 'New RAID Item',
      icon: Plus,
      badge: null
    },
    {
      id: 'governance',
      label: 'Governance Guide',
      icon: FileText,
      badge: null
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: Download,
      badge: null
    }
  ];

  const sidebarVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  };

  return (
    <motion.div 
      className="h-full flex flex-col"
      variants={sidebarVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Logo */}
      <motion.div 
        className="flex items-center gap-3 mb-8"
        variants={itemVariants}
      >
        <motion.div 
          className="w-10 h-10 bg-gradient-to-br from-[#ef9248] to-[#ff9f50] rounded-xl flex items-center justify-center shadow-lg shadow-[#ef9248]/20"
          whileHover={{ scale: 1.1, rotate: 5 }}
          whileTap={{ scale: 0.95 }}
        >
          <Shield className="w-6 h-6 text-black" />
        </motion.div>
        <div>
          <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
            RAIDMaster
          </span>
          <span className="text-xs text-gray-500 block">Enterprise Edition</span>
        </div>
      </motion.div>

      {/* User Profile Section */}
      <motion.div 
        className="mb-6 p-3 bg-[#1a1a1a] rounded-xl border border-[#262626]"
        variants={itemVariants}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">John Doe</p>
            <p className="text-xs text-gray-400">Administrator</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 hover:bg-[#262626] rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4 text-gray-400" />
          </motion.button>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 overflow-y-auto">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <motion.div
              key={item.id}
              variants={itemVariants}
              custom={index}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              <button
                onClick={() => setCurrentView(item.id)}
                className={`sidebar-item w-full ${isActive ? 'active' : ''}`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#ef9248]' : 'text-gray-400'}`} />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && (
                  <motion.span 
                    className={`px-2 py-0.5 text-xs rounded-full font-semibold ${
                      item.badge === 'AI' 
                        ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-400 border border-blue-500/30'
                        : item.badge === 'Live'
                        ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30'
                        : item.badge === 'Secure'
                        ? 'bg-gradient-to-r from-red-500/20 to-orange-500/20 text-red-400 border border-red-500/30'
                        : 'bg-[#ef9248]/20 text-[#ef9248] border border-[#ef9248]/30'
                    }`}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                  >
                    {item.badge}
                  </motion.span>
                )}
              </button>
            </motion.div>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="border-t border-[#262626] my-4"></div>

      {/* Bottom Section */}
      <motion.div className="space-y-1" variants={itemVariants}>
        {/* AI Configuration */}
        <button
          onClick={() => setCurrentView('ai-config')}
          className={`sidebar-item w-full ${currentView === 'ai-config' ? 'active' : ''}`}
        >
          <Settings className="w-5 h-5 text-gray-400" />
          <span className="flex-1 text-left">AI Configuration</span>
        </button>

        {/* Theme Toggle */}
        <button
          onClick={onToggleTheme}
          className="sidebar-item w-full"
        >
          {isDarkMode ? (
            <Moon className="w-5 h-5 text-gray-400" />
          ) : (
            <Sun className="w-5 h-5 text-gray-400" />
          )}
          <span className="flex-1 text-left">Dark Mode</span>
          <motion.div 
            className={`w-10 h-5 rounded-full p-0.5 ${isDarkMode ? 'bg-[#ef9248]' : 'bg-gray-600'}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleTheme();
            }}
          >
            <motion.div
              className="w-4 h-4 bg-white rounded-full"
              animate={{ x: isDarkMode ? 20 : 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          </motion.div>
        </button>
      </motion.div>

      {/* Version Info */}
      <motion.div 
        className="mt-4 pt-4 border-t border-[#262626] text-center"
        variants={itemVariants}
      >
        <p className="text-xs text-gray-500">Version 2.0.0</p>
        <p className="text-xs text-gray-600">© 2024 RAIDMaster</p>
      </motion.div>
    </motion.div>
  );
};

export default Sidebar;