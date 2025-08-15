import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { RAIDItem } from '../../types';

interface RAIDListPageProps {
  items: RAIDItem[];
  onSelectItem: (item: RAIDItem) => void;
}

const RAIDListPage: React.FC<RAIDListPageProps> = ({ items, onSelectItem }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || item.type === selectedType;
      const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
      
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [items, searchQuery, selectedType, selectedStatus]);

  const getTypeColor = (type: string) => {
    switch(type) {
      case 'Risk': return 'from-red-500/20 to-red-600/10 border-red-500/20';
      case 'Issue': return 'from-yellow-500/20 to-yellow-600/10 border-yellow-500/20';
      case 'Assumption': return 'from-blue-500/20 to-blue-600/10 border-blue-500/20';
      case 'Dependency': return 'from-purple-500/20 to-purple-600/10 border-purple-500/20';
      default: return 'from-gray-500/20 to-gray-600/10 border-gray-500/20';
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search and Filters */}
      <div className="p-5 pb-3 space-y-3">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items..."
            className="w-full pl-10 pr-4 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-orange-500/50 focus:outline-none transition-colors"
          />
          <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>

        {/* Type Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['all', 'Risk', 'Issue', 'Assumption', 'Dependency'].map(type => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                selectedType === type
                  ? 'bg-orange-500 text-white'
                  : 'bg-white/5 text-gray-400 border border-white/10'
              }`}
            >
              {type === 'all' ? 'All Types' : type}
            </button>
          ))}
        </div>

        {/* Status Filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {['all', 'Open', 'In Progress', 'Resolved', 'Closed'].map(status => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                selectedStatus === status
                  ? 'bg-orange-500 text-white'
                  : 'bg-white/5 text-gray-400 border border-white/10'
              }`}
            >
              {status === 'all' ? 'All Status' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="px-5 pb-3">
        <p className="text-sm text-gray-400">
          {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} found
        </p>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto px-5 pb-20">
        <AnimatePresence>
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onSelectItem(item)}
              className={`mb-3 bg-gradient-to-br ${getTypeColor(item.type)} backdrop-blur-xl rounded-2xl p-4 border`}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-gray-400">{item.id}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      item.status === 'Open' ? 'bg-blue-500/20 text-blue-400' :
                      item.status === 'In Progress' ? 'bg-yellow-500/20 text-yellow-400' :
                      item.status === 'Resolved' ? 'bg-green-500/20 text-green-400' :
                      'bg-gray-500/20 text-gray-400'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  <p className="text-sm text-gray-300 line-clamp-2 mt-1">{item.description}</p>
                </div>
                <span className="text-xl ml-3">
                  {item.type === 'Risk' ? '⚠️' :
                   item.type === 'Issue' ? '🔧' :
                   item.type === 'Assumption' ? '💭' : '🔗'}
                </span>
              </div>
              
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">👤 {item.owner}</span>
                  {item.assessment?.priority && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      item.assessment.priority === 'Critical' ? 'bg-red-500/20 text-red-400' :
                      item.assessment.priority === 'High' ? 'bg-orange-500/20 text-orange-400' :
                      item.assessment.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-green-500/20 text-green-400'
                    }`}>
                      {item.assessment.priority}
                    </span>
                  )}
                </div>
                {item.dueDate && (
                  <span className="text-xs text-gray-400">
                    📅 {new Date(item.dueDate).toLocaleDateString()}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <span className="text-5xl mb-4 block">🔍</span>
            <h3 className="text-lg font-medium text-white mb-2">No items found</h3>
            <p className="text-gray-400">Try adjusting your filters</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default RAIDListPage;