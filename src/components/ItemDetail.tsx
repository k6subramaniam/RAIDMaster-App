import React, { useState } from 'react';

interface ItemDetailProps {
  item: any;
  onBack: () => void;
}

const ItemDetail: React.FC<ItemDetailProps> = ({ item, onBack }) => {
  const [activeTab, setActiveTab] = useState('details');

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return 'less than a minute ago';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
  };

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 bg-background-secondary rounded-lg flex items-center justify-center hover:bg-background-card transition-colors"
          >
            <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="w-10 h-10 bg-background-secondary rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
              />
            </svg>
          </div>
        </div>
        <button className="btn-primary">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" 
            />
          </svg>
          <span>Edit</span>
        </button>
      </div>

      {/* Title and ID */}
      <div className="mb-2">
        <h1 className="text-3xl font-bold text-white mb-2">{item.title}</h1>
        <p className="text-text-secondary">Details for RAID item {item.id}</p>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <div 
          className={`tab ${activeTab === 'details' ? 'active' : ''}`}
          onClick={() => setActiveTab('details')}
        >
          Details
        </div>
        <div 
          className={`tab ${activeTab === 'analysis' ? 'active' : ''}`}
          onClick={() => setActiveTab('analysis')}
        >
          AI Analysis
        </div>
        <div 
          className={`tab ${activeTab === 'history' ? 'active' : ''}`}
          onClick={() => setActiveTab('history')}
        >
          History
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'details' && (
        <div className="space-y-6">
          {/* Basic Information */}
          <div className="dark-card">
            <h3 className="text-lg font-semibold text-white mb-4">Basic Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-muted">Type</span>
                <span className="text-white font-medium">{item.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Status</span>
                <span className="text-white font-medium">{item.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Owner</span>
                <span className="text-white font-medium">{item.owner}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Workstream</span>
                <span className="text-white font-medium">{item.workstream}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="dark-card">
            <h3 className="text-lg font-semibold text-white mb-4">Description</h3>
            <p className="text-text-secondary">{item.description}</p>
          </div>

          {/* Assessment */}
          <div className="dark-card">
            <h3 className="text-lg font-semibold text-white mb-4">Assessment</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-text-muted">Priority</span>
                <span className={`priority-${item.assessment.priority.toLowerCase()}`}>
                  {item.assessment.priority}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">RAID Level</span>
                <span className="text-white font-medium">{item.assessment.raidLevel.toFixed(1)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Probability</span>
                <span className="text-white font-medium">{item.assessment.probability}/10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Average Severity</span>
                <span className="text-white font-medium">{item.assessment.averageSeverity.toFixed(1)}/10</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analysis' && (
        <div className="dark-card">
          <h3 className="text-lg font-semibold text-white mb-4">AI Analysis</h3>
          <p className="text-text-secondary mb-4">
            AI-powered analysis and recommendations will be displayed here when the backend is connected.
          </p>
          <button className="btn-secondary">
            Run AI Analysis
          </button>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="dark-card">
          <h3 className="text-lg font-semibold text-white mb-4">Item History</h3>
          <p className="text-text-secondary mb-6">
            An audit trail of all changes and events for this RAID item.
          </p>

          <div className="space-y-4">
            {/* Timeline Item */}
            <div className="timeline-item">
              <div className="timeline-title">Item Created</div>
              <div className="timeline-time">{getTimeAgo(new Date(item.createdAt))}</div>
              <div className="timeline-description">
                This item was created, but no history was recorded at the time.
              </div>
            </div>

            {/* Placeholder for more history */}
            <div className="timeline-item">
              <div className="timeline-title">Status Updated</div>
              <div className="timeline-time">2 hours ago</div>
              <div className="timeline-description">
                Status changed from "Open" to "In Progress"
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-title">Owner Assigned</div>
              <div className="timeline-time">3 hours ago</div>
              <div className="timeline-description">
                Owner changed to {item.owner}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6">
        <button className="btn-secondary">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" 
            />
          </svg>
          <span>Duplicate</span>
        </button>
        <button className="btn-secondary">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" 
            />
          </svg>
          <span>Archive</span>
        </button>
        <button className="btn-secondary text-red-400 border-red-400 hover:bg-red-400/10">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" 
            />
          </svg>
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

export default ItemDetail;