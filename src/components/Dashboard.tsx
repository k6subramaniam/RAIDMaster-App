import React, { useState } from 'react';
import { useRAIDStore } from '../store/raidStore';

interface DashboardProps {
  onSelectItem: (item: any) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectItem }) => {
  const { items } = useRAIDStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const filteredItems = items.filter(item => {
    if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !item.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filterType && item.type !== filterType) return false;
    if (filterStatus && item.status !== filterStatus) return false;
    return true;
  });

  const stats = {
    total: items.length,
    critical: items.filter(i => i.assessment.priority === 'Critical').length,
    high: items.filter(i => i.assessment.priority === 'High').length,
    open: items.filter(i => i.status === 'Open').length,
    inProgress: items.filter(i => i.status === 'In Progress').length
  };

  const getPriorityClass = (priority: string) => {
    return `priority-${priority.toLowerCase().replace(' ', '-')}`;
  };

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">RAID Dashboard</h1>
        <p className="text-text-secondary">
          Monitor and manage all Risks, Assumptions, Issues, and Dependencies
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        <div className="dark-card">
          <div className="text-3xl font-bold text-white">{stats.total}</div>
          <div className="text-sm text-text-muted mt-1">Total Items</div>
        </div>
        <div className="dark-card">
          <div className="text-3xl font-bold text-status-error">{stats.critical}</div>
          <div className="text-sm text-text-muted mt-1">Critical</div>
        </div>
        <div className="dark-card">
          <div className="text-3xl font-bold text-status-warning">{stats.high}</div>
          <div className="text-sm text-text-muted mt-1">High Priority</div>
        </div>
        <div className="dark-card">
          <div className="text-3xl font-bold text-status-info">{stats.open}</div>
          <div className="text-sm text-text-muted mt-1">Open</div>
        </div>
        <div className="dark-card">
          <div className="text-3xl font-bold text-status-success">{stats.inProgress}</div>
          <div className="text-sm text-text-muted mt-1">In Progress</div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="dark-card mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search RAID items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="lg:w-48"
          >
            <option value="">All Types</option>
            <option value="Risk">Risk</option>
            <option value="Assumption">Assumption</option>
            <option value="Issue">Issue</option>
            <option value="Dependency">Dependency</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="lg:w-48"
          >
            <option value="">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>
      </div>

      {/* RAID Items Table */}
      {filteredItems.length > 0 ? (
        <div className="dark-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-sm font-semibold text-text-secondary">ID</th>
                  <th className="text-left p-4 text-sm font-semibold text-text-secondary">Type</th>
                  <th className="text-left p-4 text-sm font-semibold text-text-secondary">Title</th>
                  <th className="text-left p-4 text-sm font-semibold text-text-secondary">Owner</th>
                  <th className="text-left p-4 text-sm font-semibold text-text-secondary">Status</th>
                  <th className="text-left p-4 text-sm font-semibold text-text-secondary">Priority</th>
                  <th className="text-left p-4 text-sm font-semibold text-text-secondary">RAID Level</th>
                  <th className="text-left p-4 text-sm font-semibold text-text-secondary">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr 
                    key={item.id} 
                    className="border-b border-border hover:bg-background-elevated transition-colors cursor-pointer"
                    onClick={() => onSelectItem(item)}
                  >
                    <td className="p-4 text-sm font-medium text-primary">{item.id}</td>
                    <td className="p-4 text-sm text-white">{item.type}</td>
                    <td className="p-4">
                      <div className="text-sm font-medium text-white">{item.title}</div>
                      <div className="text-xs text-text-muted mt-1 truncate max-w-xs">
                        {item.description}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-text-secondary">{item.owner}</td>
                    <td className="p-4">
                      <span className="text-sm text-text-secondary">{item.status}</span>
                    </td>
                    <td className="p-4">
                      <span className={`${getPriorityClass(item.assessment.priority)}`}>
                        {item.assessment.priority}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-white font-medium">
                      {item.assessment.raidLevel.toFixed(1)}
                    </td>
                    <td className="p-4">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectItem(item);
                        }}
                        className="text-primary hover:text-primary-light text-sm"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="dark-card text-center py-12">
          <div className="text-text-muted mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
              />
            </svg>
          </div>
          <p className="text-white text-lg font-medium">No RAID items found</p>
          <p className="text-text-secondary mt-2">
            {searchQuery || filterType || filterStatus 
              ? 'Try adjusting your filters or search query'
              : 'Create your first RAID item to get started'}
          </p>
        </div>
      )}

      {/* Quick Actions */}
      <div className="fixed bottom-6 right-6">
        <button className="btn-primary shadow-lg">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>New RAID Item</span>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;