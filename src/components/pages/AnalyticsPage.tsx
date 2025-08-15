import React from 'react';
import { motion } from 'framer-motion';
import type { RAIDItem } from '../../types';

interface AnalyticsPageProps {
  items: RAIDItem[];
}

const AnalyticsPage: React.FC<AnalyticsPageProps> = ({ items }) => {
  const stats = {
    byType: {
      Risk: items.filter(i => i.type === 'Risk').length,
      Issue: items.filter(i => i.type === 'Issue').length,
      Assumption: items.filter(i => i.type === 'Assumption').length,
      Dependency: items.filter(i => i.type === 'Dependency').length
    },
    byStatus: {
      Open: items.filter(i => i.status === 'Open').length,
      'In Progress': items.filter(i => i.status === 'In Progress').length,
      Resolved: items.filter(i => i.status === 'Resolved').length,
      Closed: items.filter(i => i.status === 'Closed').length
    },
    byPriority: {
      Critical: items.filter(i => i.assessment?.priority === 'Critical').length,
      High: items.filter(i => i.assessment?.priority === 'High').length,
      Medium: items.filter(i => i.assessment?.priority === 'Medium').length,
      Low: items.filter(i => i.assessment?.priority === 'Low').length
    }
  };

  const getPercentage = (value: number) => {
    return items.length > 0 ? Math.round((value / items.length) * 100) : 0;
  };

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
      {/* Header */}
      <motion.div variants={item}>
        <h1 className="text-3xl font-bold text-white mb-2">Analytics</h1>
        <p className="text-gray-400">Insights from your RAID data</p>
      </motion.div>

      {/* Distribution by Type */}
      <motion.div variants={item} className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
        <h2 className="text-lg font-semibold text-white mb-4">Distribution by Type</h2>
        <div className="space-y-3">
          {Object.entries(stats.byType).map(([type, count]) => {
            const percentage = getPercentage(count);
            const colors = {
              Risk: 'bg-gradient-to-r from-red-500 to-red-600',
              Issue: 'bg-gradient-to-r from-yellow-500 to-yellow-600',
              Assumption: 'bg-gradient-to-r from-blue-500 to-blue-600',
              Dependency: 'bg-gradient-to-r from-purple-500 to-purple-600'
            };
            
            return (
              <div key={type}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-gray-300">{type}</span>
                  <span className="text-sm font-medium text-white">{count} ({percentage}%)</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className={colors[type as keyof typeof colors]}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Status Overview */}
      <motion.div variants={item} className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
        <h2 className="text-lg font-semibold text-white mb-4">Status Overview</h2>
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(stats.byStatus).map(([status, count]) => {
            const statusColors = {
              'Open': 'from-blue-500/20 to-blue-600/10 border-blue-500/20',
              'In Progress': 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/20',
              'Resolved': 'from-green-500/20 to-green-600/10 border-green-500/20',
              'Closed': 'from-gray-500/20 to-gray-600/10 border-gray-500/20'
            };
            
            return (
              <motion.div
                key={status}
                className={`bg-gradient-to-br ${statusColors[status as keyof typeof statusColors]} rounded-xl p-4 border`}
                whileTap={{ scale: 0.98 }}
              >
                <p className="text-2xl font-bold text-white">{count}</p>
                <p className="text-xs text-gray-400 mt-1">{status}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Priority Breakdown */}
      <motion.div variants={item} className="bg-white/5 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
        <h2 className="text-lg font-semibold text-white mb-4">Priority Levels</h2>
        <div className="space-y-3">
          {Object.entries(stats.byPriority).map(([priority, count]) => {
            const percentage = getPercentage(count);
            const colors = {
              Critical: 'bg-red-500',
              High: 'bg-orange-500',
              Medium: 'bg-yellow-500',
              Low: 'bg-green-500'
            };
            
            return (
              <div key={priority} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${colors[priority as keyof typeof colors]}`} />
                  <span className="text-sm text-gray-300">{priority}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={colors[priority as keyof typeof colors]}
                      initial={{ width: 0 }}
                      animate={{ width: `${percentage}%` }}
                      transition={{ duration: 0.5, delay: 0.3 }}
                    />
                  </div>
                  <span className="text-sm font-medium text-white w-12 text-right">{count}</span>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Summary Stats */}
      <motion.div variants={item} className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-xl rounded-2xl p-5 border border-orange-500/20">
        <h2 className="text-lg font-semibold text-white mb-4">Summary</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-3xl font-bold text-white">{items.length}</p>
            <p className="text-sm text-orange-400">Total Items</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">
              {Math.round((stats.byStatus.Resolved / Math.max(items.length, 1)) * 100)}%
            </p>
            <p className="text-sm text-orange-400">Resolution Rate</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AnalyticsPage;