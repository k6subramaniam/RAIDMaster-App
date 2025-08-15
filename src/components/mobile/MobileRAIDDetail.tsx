import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, User, Tag, AlertTriangle, Clock, 
  Edit, Trash2, Share2, CheckCircle, XCircle,
  MessageSquare, Paperclip, TrendingUp
} from 'lucide-react';
import type { RAIDItem } from '../../types';

interface MobileRAIDDetailProps {
  item: RAIDItem;
  onBack: () => void;
  onEdit: (item: RAIDItem) => void;
}

const MobileRAIDDetail: React.FC<MobileRAIDDetailProps> = ({ item, onBack, onEdit }) => {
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

  const getStatusIcon = (status: string) => {
    switch(status) {
      case 'Open': return <AlertTriangle size={16} />;
      case 'In Progress': return <Clock size={16} />;
      case 'Resolved': return <CheckCircle size={16} />;
      case 'Closed': return <XCircle size={16} />;
      default: return null;
    }
  };

  return (
    <div className="flex flex-col h-full bg-[var(--bg-primary)]">
      {/* Hero Section */}
      <motion.div
        className="p-4 bg-gradient-to-b from-[var(--bg-elevated)] to-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-caption text-[var(--text-tertiary)]">{item.id}</span>
              <span className="chip active text-xs">{item.type}</span>
            </div>
            <h1 className="text-title font-bold mb-2">{item.title}</h1>
            <p className="text-caption text-[var(--text-secondary)]">{item.description}</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          <div className="glass p-3 text-center">
            <div className={`w-3 h-3 rounded-full ${getPriorityColor(item.assessment?.priority)} mx-auto mb-1`}></div>
            <p className="text-micro text-[var(--text-tertiary)]">Priority</p>
            <p className="text-caption font-semibold">{item.assessment?.priority || 'None'}</p>
          </div>
          
          <div className="glass p-3 text-center">
            <div className="flex justify-center mb-1">{getStatusIcon(item.status)}</div>
            <p className="text-micro text-[var(--text-tertiary)]">Status</p>
            <p className="text-caption font-semibold">{item.status}</p>
          </div>
          
          <div className="glass p-3 text-center">
            <TrendingUp size={16} className="mx-auto mb-1 text-[var(--accent-primary)]" />
            <p className="text-micro text-[var(--text-tertiary)]">Impact</p>
            <p className="text-caption font-semibold">{item.assessment?.impactScore || 0}/10</p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex border-b border-[var(--border-subtle)]">
        {(['details', 'assessment', 'history'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-3 text-caption font-medium transition-colors ${
              activeTab === tab 
                ? 'text-[var(--accent-primary)] border-b-2 border-[var(--accent-primary)]' 
                : 'text-[var(--text-tertiary)]'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'details' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-4"
          >
            {/* Owner */}
            <div className="card">
              <div className="flex items-center gap-3">
                <User size={20} className="text-[var(--text-tertiary)]" />
                <div>
                  <p className="text-micro text-[var(--text-tertiary)]">Owner</p>
                  <p className="font-medium">{item.owner}</p>
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="card">
              <div className="flex items-center gap-3 mb-3">
                <Calendar size={20} className="text-[var(--text-tertiary)]" />
                <p className="font-medium">Timeline</p>
              </div>
              <div className="space-y-2 pl-8">
                <div className="flex justify-between">
                  <span className="text-caption text-[var(--text-tertiary)]">Created</span>
                  <span className="text-caption">{new Date(item.dateCreated).toLocaleDateString()}</span>
                </div>
                {item.dueDate && (
                  <div className="flex justify-between">
                    <span className="text-caption text-[var(--text-tertiary)]">Due Date</span>
                    <span className="text-caption">{new Date(item.dueDate).toLocaleDateString()}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-caption text-[var(--text-tertiary)]">Modified</span>
                  <span className="text-caption">{new Date(item.dateModified).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Tags */}
            {item.tags && item.tags.length > 0 && (
              <div className="card">
                <div className="flex items-center gap-3 mb-3">
                  <Tag size={20} className="text-[var(--text-tertiary)]" />
                  <p className="font-medium">Tags</p>
                </div>
                <div className="flex flex-wrap gap-2 pl-8">
                  {item.tags.map((tag, index) => (
                    <span key={index} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Related Items */}
            {item.relatedItems && item.relatedItems.length > 0 && (
              <div className="card">
                <div className="flex items-center gap-3 mb-3">
                  <Paperclip size={20} className="text-[var(--text-tertiary)]" />
                  <p className="font-medium">Related Items</p>
                </div>
                <div className="space-y-2 pl-8">
                  {item.relatedItems.map((relatedId, index) => (
                    <p key={index} className="text-caption text-[var(--accent-primary)]">
                      {relatedId}
                    </p>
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
                <div className="card">
                  <h3 className="font-medium mb-3">Impact Scores</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-caption">Likelihood</span>
                        <span className="text-caption font-medium">{item.assessment.likelihood}/5</span>
                      </div>
                      <div className="h-2 bg-[var(--bg-hover)] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
                          style={{ width: `${(item.assessment.likelihood / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-caption">Impact</span>
                        <span className="text-caption font-medium">{item.assessment.impactScore}/10</span>
                      </div>
                      <div className="h-2 bg-[var(--bg-hover)] rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)]"
                          style={{ width: `${(item.assessment.impactScore / 10) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {item.assessment.mitigationPlan && (
                  <div className="card">
                    <h3 className="font-medium mb-2">Mitigation Plan</h3>
                    <p className="text-caption text-[var(--text-secondary)]">
                      {item.assessment.mitigationPlan}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-8">
                <AlertTriangle size={48} className="mx-auto mb-3 text-[var(--text-tertiary)]" />
                <p className="text-caption">No assessment data available</p>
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
              item.history.map((entry, index) => (
                <div key={entry.id} className="card">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold">
                      {entry.user?.charAt(0) || '?'}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{entry.user}</span>
                        <span className="text-micro text-[var(--text-tertiary)]">
                          {new Date(entry.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-caption text-[var(--text-secondary)]">{entry.action}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8">
                <MessageSquare size={48} className="mx-auto mb-3 text-[var(--text-tertiary)]" />
                <p className="text-caption">No history available</p>
              </div>
            )}
          </motion.div>
        )}
      </div>

      {/* Action Bar */}
      <div className="p-4 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] safe-bottom">
        <div className="flex gap-3">
          <button 
            onClick={() => onEdit(item)}
            className="btn btn-primary flex-1"
          >
            <Edit size={18} />
            Edit
          </button>
          <button className="btn btn-secondary">
            <Share2 size={18} />
          </button>
          <button className="btn btn-secondary">
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileRAIDDetail;