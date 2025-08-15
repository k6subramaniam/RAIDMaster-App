import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, TrendingUp, Users, Clock, 
  ChevronRight, Activity, Target, Shield,
  Zap, AlertCircle, CheckCircle, XCircle,
  ArrowUp, ArrowDown, Minus, RefreshCw
} from 'lucide-react';
import { useRAIDStore } from '../store/raidStore';
import type { RAIDItem } from '../types';

interface DashboardProps {
  onSelectItem: (item: RAIDItem) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectItem }) => {
  const { items } = useRAIDStore();
  const [refreshing, setRefreshing] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'risk' | 'assumption' | 'issue' | 'dependency'>('all');
  const [touchStart, setTouchStart] = useState(0);
  const [pullDistance, setPullDistance] = useState(0);

  // Pull to refresh functionality
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      setTouchStart(e.touches[0].clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (window.scrollY === 0 && e.touches[0].clientY > touchStart) {
        const distance = e.touches[0].clientY - touchStart;
        setPullDistance(Math.min(distance, 100));
      }
    };

    const handleTouchEnd = () => {
      if (pullDistance > 60) {
        handleRefresh();
      }
      setPullDistance(0);
    };

    window.addEventListener('touchstart', handleTouchStart);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [touchStart, pullDistance]);

  const handleRefresh = async () => {
    setRefreshing(true);
    // Simulate refresh
    await new Promise(resolve => setTimeout(resolve, 1500));
    setRefreshing(false);
  };

  const getFilteredItems = () => {
    if (selectedFilter === 'all') return items;
    return items.filter(item => item.type.toLowerCase() === selectedFilter);
  };

  const filteredItems = getFilteredItems();

  const stats = {
    total: items.length,
    critical: items.filter(i => i.assessment?.priority === 'Critical').length,
    high: items.filter(i => i.assessment?.priority === 'High').length,
    open: items.filter(i => i.status === 'Open').length,
    inProgress: items.filter(i => i.status === 'In Progress').length
  };

  const getTypeIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'risk': return <AlertTriangle className="w-5 h-5" />;
      case 'assumption': return <Target className="w-5 h-5" />;
      case 'issue': return <AlertCircle className="w-5 h-5" />;
      case 'dependency': return <Activity className="w-5 h-5" />;
      default: return <Shield className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type.toLowerCase()) {
      case 'risk': return 'from-red-500/20 to-red-600/10 border-red-500/30';
      case 'assumption': return 'from-blue-500/20 to-blue-600/10 border-blue-500/30';
      case 'issue': return 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/30';
      case 'dependency': return 'from-purple-500/20 to-purple-600/10 border-purple-500/30';
      default: return 'from-gray-500/20 to-gray-600/10 border-gray-500/30';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Open': return <AlertCircle className="w-4 h-4" />;
      case 'In Progress': return <Clock className="w-4 h-4" />;
      case 'Resolved': return <CheckCircle className="w-4 h-4" />;
      case 'Closed': return <XCircle className="w-4 h-4" />;
      default: return <Minus className="w-4 h-4" />;
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1]
      }
    }),
    hover: {
      scale: 1.02,
      transition: { duration: 0.2 }
    },
    tap: {
      scale: 0.98
    }
  };

  const filterChips = [
    { id: 'all', label: 'All', count: items.length },
    { id: 'risk', label: 'Risks', count: items.filter(i => i.type === 'Risk').length },
    { id: 'assumption', label: 'Assumptions', count: items.filter(i => i.type === 'Assumption').length },
    { id: 'issue', label: 'Issues', count: items.filter(i => i.type === 'Issue').length },
    { id: 'dependency', label: 'Dependencies', count: items.filter(i => i.type === 'Dependency').length }
  ];

  return (
    <div className="min-h-screen">
      {/* Pull to refresh indicator */}
      <AnimatePresence>
        {(pullDistance > 0 || refreshing) && (
          <motion.div
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              rotate: refreshing ? 360 : pullDistance * 3
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-[#ef9248] to-[#ff9f50] rounded-full flex items-center justify-center shadow-lg">
              <RefreshCw className={`w-5 h-5 text-black ${refreshing ? 'animate-spin' : ''}`} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header with gradient */}
      <motion.div 
        className="mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-2">
          RAID Dashboard
        </h1>
        <p className="text-gray-400">Real-time insights and management</p>
      </motion.div>

      {/* Stats Cards */}
      <motion.div 
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <motion.div 
          className="glass-card p-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Total Items</span>
            <Shield className="w-4 h-4 text-[#ef9248]" />
          </div>
          <div className="text-2xl font-bold text-white">{stats.total}</div>
          <div className="flex items-center gap-1 mt-1">
            <ArrowUp className="w-3 h-3 text-green-500" />
            <span className="text-xs text-green-500">12%</span>
          </div>
        </motion.div>

        <motion.div 
          className="glass-card p-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Critical</span>
            <AlertTriangle className="w-4 h-4 text-red-500" />
          </div>
          <div className="text-2xl font-bold text-white">{stats.critical}</div>
          <div className="flex items-center gap-1 mt-1">
            <ArrowDown className="w-3 h-3 text-green-500" />
            <span className="text-xs text-green-500">8%</span>
          </div>
        </motion.div>

        <motion.div 
          className="glass-card p-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">In Progress</span>
            <Clock className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-bold text-white">{stats.inProgress}</div>
          <div className="flex items-center gap-1 mt-1">
            <ArrowUp className="w-3 h-3 text-yellow-500" />
            <span className="text-xs text-yellow-500">24%</span>
          </div>
        </motion.div>

        <motion.div 
          className="glass-card p-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Open</span>
            <Activity className="w-4 h-4 text-green-500" />
          </div>
          <div className="text-2xl font-bold text-white">{stats.open}</div>
          <div className="flex items-center gap-1 mt-1">
            <Minus className="w-3 h-3 text-gray-500" />
            <span className="text-xs text-gray-500">0%</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Filter Chips */}
      <motion.div 
        className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {filterChips.map((chip) => (
          <motion.button
            key={chip.id}
            onClick={() => setSelectedFilter(chip.id as any)}
            className={`px-4 py-2 rounded-full border whitespace-nowrap transition-all ${
              selectedFilter === chip.id
                ? 'bg-gradient-to-r from-[#ef9248] to-[#ff9f50] border-transparent text-black font-semibold'
                : 'bg-[#1a1a1a] border-[#262626] text-gray-400 hover:border-[#ef9248] hover:text-white'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {chip.label}
            {chip.count > 0 && (
              <span className={`ml-2 px-1.5 py-0.5 text-xs rounded-full ${
                selectedFilter === chip.id
                  ? 'bg-black/20 text-black'
                  : 'bg-[#262626] text-gray-400'
              }`}>
                {chip.count}
              </span>
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* RAID Items List */}
      <AnimatePresence mode="popLayout">
        {filteredItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center py-12"
          >
            <Zap className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-400 mb-2">No items found</h3>
            <p className="text-gray-500">Create your first RAID item to get started</p>
          </motion.div>
        ) : (
          <motion.div className="grid gap-4">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                whileTap="tap"
                onClick={() => onSelectItem(item)}
                className={`glass-card p-4 cursor-pointer border bg-gradient-to-br ${getTypeColor(item.type)}`}
                layoutId={`item-${item.id}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-gradient-to-br ${getTypeColor(item.type)}`}>
                      {getTypeIcon(item.type)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-white text-sm sm:text-base line-clamp-1">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-400">{item.id}</span>
                        <span className="text-xs text-gray-600">•</span>
                        <span className="text-xs text-gray-400">{item.type}</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>

                <p className="text-sm text-gray-400 mb-3 line-clamp-2">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${getPriorityColor(item.assessment?.priority || 'Low')}`} />
                    <span className="text-xs text-gray-400">{item.assessment?.priority || 'Low'}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-gray-400">
                      {getStatusIcon(item.status)}
                      <span className="text-xs">{item.status}</span>
                    </div>
                    <div className="flex items-center gap-1 text-gray-400">
                      <Users className="w-4 h-4" />
                      <span className="text-xs">{item.owner}</span>
                    </div>
                  </div>
                </div>

                {/* Progress bar for items with progress */}
                {item.status === 'In Progress' && (
                  <div className="mt-3">
                    <div className="h-1 bg-[#262626] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#ef9248] to-[#ff9f50]"
                        initial={{ width: 0 }}
                        animate={{ width: '65%' }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;