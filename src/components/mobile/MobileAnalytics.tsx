import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, PieChart, BarChart3, Activity, Calendar, Filter } from 'lucide-react';
import type { RAIDItem } from '../../types';

interface MobileAnalyticsProps {
  items: RAIDItem[];
}

const MobileAnalytics: React.FC<MobileAnalyticsProps> = ({ items }) => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Calculate statistics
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
    },
    trends: {
      newThisWeek: Math.floor(Math.random() * 10) + 5,
      resolvedThisWeek: Math.floor(Math.random() * 8) + 3,
      averageResolutionTime: Math.floor(Math.random() * 10) + 2
    }
  };

  const getPercentage = (value: number, total: number) => {
    return total > 0 ? Math.round((value / total) * 100) : 0;
  };

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-display bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Analytics
        </h1>
        <p className="text-caption mt-2">Insights and trends from your RAID data</p>
      </motion.div>

      {/* Time Range Selector */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="flex gap-2"
      >
        {(['week', 'month', 'year'] as const).map(range => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`chip ${timeRange === range ? 'active' : ''}`}
          >
            <Calendar size={14} />
            {range.charAt(0).toUpperCase() + range.slice(1)}
          </button>
        ))}
      </motion.div>

      {/* Key Metrics */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 gap-3"
      >
        <div className="glass p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp size={18} className="text-green-500" />
            <span className="text-caption">New Items</span>
          </div>
          <div className="text-2xl font-bold">{stats.trends.newThisWeek}</div>
          <p className="text-micro text-[var(--text-tertiary)]">This {timeRange}</p>
        </div>

        <div className="glass p-4">
          <div className="flex items-center gap-2 mb-2">
            <Activity size={18} className="text-blue-500" />
            <span className="text-caption">Resolved</span>
          </div>
          <div className="text-2xl font-bold">{stats.trends.resolvedThisWeek}</div>
          <p className="text-micro text-[var(--text-tertiary)]">This {timeRange}</p>
        </div>
      </motion.div>

      {/* Distribution by Type */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-3"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-heading font-semibold">By Type</h2>
          <PieChart size={20} className="text-[var(--text-tertiary)]" />
        </div>
        
        <div className="glass p-4 space-y-3">
          {Object.entries(stats.byType).map(([type, count], index) => {
            const percentage = getPercentage(count, items.length);
            const colors = {
              Risk: 'from-red-500 to-red-600',
              Issue: 'from-yellow-500 to-yellow-600',
              Assumption: 'from-blue-500 to-blue-600',
              Dependency: 'from-purple-500 to-purple-600'
            };
            
            return (
              <motion.div
                key={type}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-caption">{type}</span>
                  <span className="text-caption font-medium">{count} ({percentage}%)</span>
                </div>
                <div className="h-2 bg-[var(--bg-hover)] rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full bg-gradient-to-r ${colors[type as keyof typeof colors]}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.05 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Distribution by Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-3"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-heading font-semibold">By Status</h2>
          <BarChart3 size={20} className="text-[var(--text-tertiary)]" />
        </div>
        
        <div className="glass p-4">
          <div className="flex justify-between items-end h-32">
            {Object.entries(stats.byStatus).map(([status, count], index) => {
              const height = items.length > 0 ? (count / items.length) * 100 : 0;
              const statusColors = {
                'Open': 'from-blue-500 to-blue-600',
                'In Progress': 'from-yellow-500 to-yellow-600',
                'Resolved': 'from-green-500 to-green-600',
                'Closed': 'from-gray-500 to-gray-600'
              };
              
              return (
                <motion.div
                  key={status}
                  className="flex-1 flex flex-col items-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                >
                  <span className="text-micro font-medium mb-1">{count}</span>
                  <motion.div
                    className={`w-full max-w-[40px] bg-gradient-to-t ${
                      statusColors[status as keyof typeof statusColors]
                    } rounded-t-lg`}
                    initial={{ height: 0 }}
                    animate={{ height: `${Math.max(height, 10)}%` }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.05 }}
                  />
                  <span className="text-micro text-[var(--text-tertiary)] mt-2 text-center">
                    {status.split(' ')[0]}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Priority Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="space-y-3"
      >
        <h2 className="text-heading font-semibold">Priority Breakdown</h2>
        
        <div className="grid grid-cols-2 gap-3">
          {Object.entries(stats.byPriority).map(([priority, count], index) => {
            const colors = {
              Critical: 'bg-red-500',
              High: 'bg-orange-500',
              Medium: 'bg-yellow-500',
              Low: 'bg-green-500'
            };
            
            return (
              <motion.div
                key={priority}
                className="glass p-3 text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className={`w-3 h-3 rounded-full ${colors[priority as keyof typeof colors]} mx-auto mb-2`} />
                <div className="text-xl font-bold">{count}</div>
                <p className="text-micro text-[var(--text-tertiary)]">{priority}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Average Resolution Time */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass p-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium mb-1">Avg Resolution Time</h3>
            <p className="text-2xl font-bold">{stats.trends.averageResolutionTime} days</p>
          </div>
          <div className="w-16 h-16 rounded-full border-4 border-[var(--accent-primary)] border-t-transparent animate-spin" />
        </div>
      </motion.div>
    </div>
  );
};

export default MobileAnalytics;