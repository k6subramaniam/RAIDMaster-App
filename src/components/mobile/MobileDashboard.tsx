import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, TrendingUp, Clock, CheckCircle, ArrowUp, ArrowDown } from 'lucide-react';
import type { RAIDItem } from '../../types';

interface MobileDashboardProps {
  items: RAIDItem[];
  onSelectItem: (item: RAIDItem) => void;
}

const MobileDashboard: React.FC<MobileDashboardProps> = ({ items, onSelectItem }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const stats = {
    total: items.length,
    critical: items.filter(i => i.assessment?.priority === 'Critical').length,
    inProgress: items.filter(i => i.status === 'In Progress').length,
    resolved: items.filter(i => i.status === 'Resolved').length
  };

  const recentItems = items.slice(0, 5);

  const categories = [
    { id: 'all', label: 'All', count: items.length },
    { id: 'risk', label: 'Risks', count: items.filter(i => i.type === 'Risk').length },
    { id: 'issue', label: 'Issues', count: items.filter(i => i.type === 'Issue').length },
    { id: 'assumption', label: 'Assumptions', count: items.filter(i => i.type === 'Assumption').length },
    { id: 'dependency', label: 'Dependencies', count: items.filter(i => i.type === 'Dependency').length }
  ];

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'Risk': return 'from-red-500/20 to-red-600/10';
      case 'Issue': return 'from-yellow-500/20 to-yellow-600/10';
      case 'Assumption': return 'from-blue-500/20 to-blue-600/10';
      case 'Dependency': return 'from-purple-500/20 to-purple-600/10';
      default: return 'from-gray-500/20 to-gray-600/10';
    }
  };

  const getPriorityIcon = (priority?: string) => {
    switch(priority) {
      case 'Critical': return '🔴';
      case 'High': return '🟠';
      case 'Medium': return '🟡';
      case 'Low': return '🟢';
      default: return '⚪';
    }
  };

  return (
    <div className="p-4 space-y-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-display bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-caption mt-2">Track and manage your RAID items</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        className="grid grid-cols-2 gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <motion.div
          className="glass p-4"
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-caption">Total Items</span>
            <AlertTriangle size={16} className="text-[var(--accent-primary)]" />
          </div>
          <div className="text-2xl font-bold">{stats.total}</div>
          <div className="flex items-center gap-1 mt-1">
            <ArrowUp size={12} className="text-green-500" />
            <span className="text-micro text-green-500">12%</span>
          </div>
        </motion.div>

        <motion.div
          className="glass p-4"
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-caption">Critical</span>
            <TrendingUp size={16} className="text-red-500" />
          </div>
          <div className="text-2xl font-bold">{stats.critical}</div>
          <div className="flex items-center gap-1 mt-1">
            <ArrowDown size={12} className="text-green-500" />
            <span className="text-micro text-green-500">5%</span>
          </div>
        </motion.div>

        <motion.div
          className="glass p-4"
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-caption">In Progress</span>
            <Clock size={16} className="text-blue-500" />
          </div>
          <div className="text-2xl font-bold">{stats.inProgress}</div>
          <div className="flex items-center gap-1 mt-1">
            <ArrowUp size={12} className="text-yellow-500" />
            <span className="text-micro text-yellow-500">8%</span>
          </div>
        </motion.div>

        <motion.div
          className="glass p-4"
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-caption">Resolved</span>
            <CheckCircle size={16} className="text-green-500" />
          </div>
          <div className="text-2xl font-bold">{stats.resolved}</div>
          <div className="flex items-center gap-1 mt-1">
            <ArrowUp size={12} className="text-green-500" />
            <span className="text-micro text-green-500">23%</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <h2 className="text-heading mb-3">Categories</h2>
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`chip ${selectedCategory === cat.id ? 'active' : ''}`}
            >
              <span>{cat.label}</span>
              {cat.count > 0 && (
                <span className="px-1.5 py-0.5 bg-black/20 rounded-full text-xs">
                  {cat.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Recent Items */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-heading">Recent Items</h2>
          <button className="text-caption text-[var(--accent-primary)]">View All</button>
        </div>
        
        <div className="space-y-3">
          {recentItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * index }}
              onClick={() => onSelectItem(item)}
              className={`card bg-gradient-to-br ${getTypeColor(item.type)}`}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-micro text-[var(--text-tertiary)]">{item.id}</span>
                    <span className="text-micro px-2 py-0.5 bg-[var(--bg-hover)] rounded-full">
                      {item.type}
                    </span>
                  </div>
                  <h3 className="font-semibold line-clamp-1">{item.title}</h3>
                  <p className="text-caption line-clamp-2 mt-1">{item.description}</p>
                </div>
                <span className="text-xl">{getPriorityIcon(item.assessment?.priority)}</span>
              </div>
              
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-[10px] font-bold">
                    {item.owner?.charAt(0) || 'U'}
                  </div>
                  <span className="text-micro">{item.owner}</span>
                </div>
                <span className="text-micro text-[var(--text-tertiary)]">{item.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default MobileDashboard;