import React from 'react';
import { motion } from 'framer-motion';
import type { RAIDItem } from '../../types';
import type { PageType } from '../../App';

interface HomePageProps {
  items: RAIDItem[];
  onSelectItem: (item: RAIDItem) => void;
  onNavigate: (page: PageType) => void;
}

const HomePage: React.FC<HomePageProps> = ({ items, onSelectItem, onNavigate }) => {
  const stats = {
    total: items.length,
    critical: items.filter(i => i.assessment?.priority === 'Critical').length,
    inProgress: items.filter(i => i.status === 'In Progress').length,
    resolved: items.filter(i => i.status === 'Resolved').length
  };

  const recentItems = items.slice(0, 3);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="p-5 pb-20 space-y-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Welcome Section */}
      <motion.div variants={item}>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back! 👋</h1>
        <p className="text-gray-400">Here's your RAID overview</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div className="grid grid-cols-2 gap-4" variants={item}>
        <motion.div
          className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-2xl p-5 border border-blue-500/20"
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-blue-400 text-sm font-medium">Total Items</span>
            <span className="text-2xl">📊</span>
          </div>
          <p className="text-3xl font-bold text-white">{stats.total}</p>
          <p className="text-xs text-blue-400 mt-1">↑ 12% from last week</p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-red-500/20 to-red-600/10 backdrop-blur-xl rounded-2xl p-5 border border-red-500/20"
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-red-400 text-sm font-medium">Critical</span>
            <span className="text-2xl">🚨</span>
          </div>
          <p className="text-3xl font-bold text-white">{stats.critical}</p>
          <p className="text-xs text-red-400 mt-1">Needs attention</p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 backdrop-blur-xl rounded-2xl p-5 border border-yellow-500/20"
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-yellow-400 text-sm font-medium">In Progress</span>
            <span className="text-2xl">⏳</span>
          </div>
          <p className="text-3xl font-bold text-white">{stats.inProgress}</p>
          <p className="text-xs text-yellow-400 mt-1">Being worked on</p>
        </motion.div>

        <motion.div
          className="bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-xl rounded-2xl p-5 border border-green-500/20"
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-green-400 text-sm font-medium">Resolved</span>
            <span className="text-2xl">✅</span>
          </div>
          <p className="text-3xl font-bold text-white">{stats.resolved}</p>
          <p className="text-xs text-green-400 mt-1">↑ 23% this month</p>
        </motion.div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={item}>
        <h2 className="text-xl font-semibold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-3">
          <motion.button
            onClick={() => onNavigate('create')}
            className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10 flex flex-col items-center gap-2"
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl">➕</span>
            <span className="text-xs text-gray-400">New Item</span>
          </motion.button>
          
          <motion.button
            onClick={() => onNavigate('list')}
            className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10 flex flex-col items-center gap-2"
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl">📋</span>
            <span className="text-xs text-gray-400">View All</span>
          </motion.button>
          
          <motion.button
            onClick={() => onNavigate('analytics')}
            className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10 flex flex-col items-center gap-2"
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-2xl">📈</span>
            <span className="text-xs text-gray-400">Reports</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Recent Items */}
      <motion.div variants={item}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-white">Recent Items</h2>
          <button
            onClick={() => onNavigate('list')}
            className="text-orange-500 text-sm font-medium"
          >
            See all →
          </button>
        </div>
        
        <div className="space-y-3">
          {recentItems.length > 0 ? (
            recentItems.map((raidItem, index) => (
              <motion.div
                key={raidItem.id}
                onClick={() => onSelectItem(raidItem)}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs text-gray-500">{raidItem.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        raidItem.type === 'Risk' ? 'bg-red-500/20 text-red-400' :
                        raidItem.type === 'Issue' ? 'bg-yellow-500/20 text-yellow-400' :
                        raidItem.type === 'Assumption' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-purple-500/20 text-purple-400'
                      }`}>
                        {raidItem.type}
                      </span>
                    </div>
                    <h3 className="font-medium text-white line-clamp-1">{raidItem.title}</h3>
                    <p className="text-sm text-gray-400 line-clamp-2 mt-1">{raidItem.description}</p>
                  </div>
                  <span className="text-xl">
                    {raidItem.assessment?.priority === 'Critical' ? '🔴' :
                     raidItem.assessment?.priority === 'High' ? '🟠' :
                     raidItem.assessment?.priority === 'Medium' ? '🟡' : '🟢'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                  <span className="text-xs text-gray-500">👤 {raidItem.owner}</span>
                  <span className="text-xs text-gray-500">{raidItem.status}</span>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-8">
              <span className="text-4xl mb-3 block">📭</span>
              <p className="text-gray-400">No items yet</p>
              <button
                onClick={() => onNavigate('create')}
                className="mt-4 px-6 py-2 bg-orange-500 text-white rounded-xl font-medium"
              >
                Create First Item
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default HomePage;