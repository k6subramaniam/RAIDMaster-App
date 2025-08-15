import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, SortAsc, Search } from 'lucide-react';
import type { RAIDItem } from '../../types';

interface MobileRAIDListProps {
  items: RAIDItem[];
  onSelectItem: (item: RAIDItem) => void;
}

const MobileRAIDList: React.FC<MobileRAIDListProps> = ({ items, onSelectItem }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredItems = useMemo(() => {
    return items.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = selectedType === 'all' || item.type === selectedType;
      const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
      
      return matchesSearch && matchesType && matchesStatus;
    });
  }, [items, searchQuery, selectedType, selectedStatus]);

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'Risk': return '⚠️';
      case 'Issue': return '🔧';
      case 'Assumption': return '💭';
      case 'Dependency': return '🔗';
      default: return '📌';
    }
  };

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Open': return 'text-blue-500';
      case 'In Progress': return 'text-yellow-500';
      case 'Resolved': return 'text-green-500';
      case 'Closed': return 'text-gray-500';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Search Bar */}
      <div className="p-4 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
        <div className="relative">
          <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search RAID items..."
            className="w-full pl-10 pr-4 py-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg active:bg-[var(--bg-hover)]"
          >
            <Filter size={18} className={showFilters ? 'text-[var(--accent-primary)]' : ''} />
          </button>
        </div>
      </div>

      {/* Filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]"
          >
            <div className="p-4 space-y-3">
              <div>
                <label className="text-micro text-[var(--text-tertiary)] mb-2 block">Type</label>
                <div className="flex gap-2 flex-wrap">
                  {['all', 'Risk', 'Issue', 'Assumption', 'Dependency'].map(type => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`chip ${selectedType === type ? 'active' : ''}`}
                    >
                      {type === 'all' ? 'All' : type}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="text-micro text-[var(--text-tertiary)] mb-2 block">Status</label>
                <div className="flex gap-2 flex-wrap">
                  {['all', 'Open', 'In Progress', 'Resolved', 'Closed'].map(status => (
                    <button
                      key={status}
                      onClick={() => setSelectedStatus(status)}
                      className={`chip ${selectedStatus === status ? 'active' : ''}`}
                    >
                      {status === 'all' ? 'All' : status}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results Count */}
      <div className="px-4 py-2 bg-[var(--bg-secondary)] border-b border-[var(--border-subtle)]">
        <p className="text-caption">
          {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} found
        </p>
      </div>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        <AnimatePresence>
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onSelectItem(item)}
              className="card"
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl mt-1">{getTypeIcon(item.type)}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-micro text-[var(--text-tertiary)]">{item.id}</span>
                    <span className={`text-micro font-medium ${getStatusColor(item.status)}`}>
                      • {item.status}
                    </span>
                  </div>
                  <h3 className="font-semibold truncate">{item.title}</h3>
                  <p className="text-caption line-clamp-2 mt-1">{item.description}</p>
                  
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center gap-1">
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-[9px] font-bold">
                        {item.owner?.charAt(0) || '?'}
                      </div>
                      <span className="text-micro">{item.owner}</span>
                    </div>
                    
                    {item.assessment?.priority && (
                      <span className={`text-micro px-2 py-0.5 rounded-full ${
                        item.assessment.priority === 'Critical' ? 'bg-red-500/20 text-red-400' :
                        item.assessment.priority === 'High' ? 'bg-orange-500/20 text-orange-400' :
                        item.assessment.priority === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-green-500/20 text-green-400'
                      }`}>
                        {item.assessment.priority}
                      </span>
                    )}
                    
                    {item.dueDate && (
                      <span className="text-micro text-[var(--text-tertiary)]">
                        Due: {new Date(item.dueDate).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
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
            <span className="text-4xl mb-4 block">🔍</span>
            <h3 className="text-heading mb-2">No items found</h3>
            <p className="text-caption">Try adjusting your filters or search query</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MobileRAIDList;