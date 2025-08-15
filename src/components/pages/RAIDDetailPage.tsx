import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { RAIDItem } from '../../types';

interface RAIDDetailPageProps {
  item: RAIDItem;
  onBack: () => void;
  onEdit: (item: RAIDItem) => void;
}

const RAIDDetailPage: React.FC<RAIDDetailPageProps> = ({ item, onBack, onEdit }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'assessment' | 'history'>('details');

  const getPriorityColor = (priority?: string) => {
    switch(priority) {
      case 'Critical': return 'bg-red-500';
      case 'High': return 'bg-orange-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="h-full flex flex-col bg-black">
      {/* Hero Section */}
      <motion.div
        className="bg-gradient-to-b from-white/5 to-transparent p-5 pb-3"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs text-gray-500">{item.id}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            item.type === 'Risk' ? 'bg-red-500/20 text-red-400' :
            item.type === 'Issue' ? 'bg-yellow-500/20 text-yellow-400' :
            item.type === 'Assumption' ? 'bg-blue-500/20 text-blue-400' :
            'bg-purple-500/20 text-purple-400'
          }`}>
            {item.type}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">{item.title}</h1>
        <p className="text-gray-400">{item.description}</p>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-3 text-center border border-white/10">
            <div className={`w-3 h-3 rounded-full ${getPriorityColor(item.assessment?.priority)} mx-auto mb-1`}></div>
            <p className="text-xs text-gray-400">Priority</p>
            <p className="text-sm font-medium text-white">{item.assessment?.priority || 'None'}</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-3 text-center border border-white/10">
            <span className="text-lg mb-1 block">
              {item.status === 'Open' ? '🔵' :
               item.status === 'In Progress' ? '🟡' :
               item.status === 'Resolved' ? '🟢' : '⚫'}
            </span>
            <p className="text-xs text-gray-400">Status</p>
            <p className="text-sm font-medium text-white">{item.status}</p>
          </div>
          
          <div className="bg-white/5 backdrop-blur-xl rounded-xl p-3 text-center border border-white/10">
            <span className="text-lg mb-1 block">📈</span>
            <p className="text-xs text-gray-400">Impact</p>
            <p className="text-sm font-medium text-white">{item.assessment?.impactScore || 0}/10</p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex border-b border-white/10">
        {(['details', 'assessment', 'history'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${
              activeTab === tab 
                ? 'text-orange-500 border-b-2 border-orange-500' 
                : 'text-gray-400'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-5 pb-20">
        {activeTab === 'details' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
              <p className="text-xs text-gray-400 mb-1">Owner</p>
              <p className="text-white font-medium">👤 {item.owner}</p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
              <p className="text-xs text-gray-400 mb-2">Timeline</p>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Created</span>
                  <span className="text-sm text-white">{new Date(item.dateCreated).toLocaleDateString()}</span>
                </div>
                {item.dueDate && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Due Date</span>
                    <span className="text-sm text-white">{new Date(item.dueDate).toLocaleDateString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Modified</span>
                  <span className="text-sm text-white">{new Date(item.dateModified).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {item.tags && item.tags.length > 0 && (
              <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                <p className="text-xs text-gray-400 mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-white/10 rounded-full text-xs text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'assessment' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {item.assessment ? (
              <>
                <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                  <h3 className="font-medium text-white mb-3">Risk Assessment</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-400">Likelihood</span>
                        <span className="text-sm font-medium text-white">{item.assessment.likelihood}/5</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-orange-500 to-orange-600"
                          style={{ width: `${(item.assessment.likelihood / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-400">Impact</span>
                        <span className="text-sm font-medium text-white">{item.assessment.impactScore}/10</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-orange-500 to-orange-600"
                          style={{ width: `${(item.assessment.impactScore / 10) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {item.assessment.mitigationPlan && (
                  <div className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                    <h3 className="font-medium text-white mb-2">Mitigation Plan</h3>
                    <p className="text-sm text-gray-300">{item.assessment.mitigationPlan}</p>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <span className="text-4xl mb-3 block">📊</span>
                <p className="text-gray-400">No assessment data</p>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'history' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            {item.history && item.history.length > 0 ? (
              item.history.map((entry) => (
                <div key={entry.id} className="bg-white/5 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-xs font-bold text-white">
                      {entry.user?.charAt(0) || '?'}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm text-white">{entry.user}</span>
                        <span className="text-xs text-gray-500">
                          {new Date(entry.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-300">{entry.action}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <span className="text-4xl mb-3 block">📜</span>
                <p className="text-gray-400">No history available</p>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Action Bar */}
      <div className="p-5 bg-gray-900/50 backdrop-blur-xl border-t border-white/10">
        <div className="flex gap-3">
          <motion.button 
            onClick={() => onEdit(item)}
            className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium flex items-center justify-center gap-2"
            whileTap={{ scale: 0.95 }}
          >
            <span>✏️</span>
            Edit
          </motion.button>
          <motion.button 
            className="py-3 px-5 bg-white/5 text-gray-400 rounded-xl border border-white/10"
            whileTap={{ scale: 0.95 }}
          >
            <span>🗑️</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default RAIDDetailPage;