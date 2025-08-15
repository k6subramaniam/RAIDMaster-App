import React, { useState } from 'react';
import { useRAIDStore } from '../store/raidStore';
import RAIDForm from './RAIDForm';
import ItemDetail from './ItemDetail';

// Type icons mapping
const typeIcons = {
  Risk: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
        d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
      />
    </svg>
  ),
  Assumption: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
        d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" 
      />
    </svg>
  ),
  Issue: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
      />
    </svg>
  ),
  Dependency: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
        d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" 
      />
    </svg>
  ),
  Action: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" 
      />
    </svg>
  ),
  Decision: (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
        d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" 
      />
    </svg>
  )
};

export default function Dashboard() {
  const { items, deleteItem, archiveItem } = useRAIDStore();
  const [showForm, setShowForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [filter, setFilter] = useState({ type: '', priority: '', status: '' });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = items.filter(item => {
    if (searchQuery && !item.title.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !item.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filter.type && item.type !== filter.type) return false;
    if (filter.priority && item.assessment.priority !== filter.priority) return false;
    if (filter.status && item.status !== filter.status) return false;
    return true;
  });

  const stats = {
    total: items.length,
    critical: items.filter(i => i.assessment.priority === 'Critical').length,
    high: items.filter(i => i.assessment.priority === 'High').length,
    open: items.filter(i => i.status === 'Open').length
  };

  if (selectedItem) {
    return <ItemDetail item={selectedItem} onBack={() => setSelectedItem(null)} />;
  }

  if (showForm) {
    return <RAIDForm onClose={() => setShowForm(false)} />;
  }

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-primary mb-2">RAID Dashboard</h2>
        <p className="text-text-secondary mb-6">Manage Risks, Assumptions, Issues, and Dependencies</p>
        <button
          onClick={() => setShowForm(true)}
          className="btn btn-primary inline-flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>New RAID Item</span>
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="card animate-slideUp" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" 
                />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary">{stats.total}</div>
              <div className="text-sm text-text-secondary">Total Items</div>
            </div>
          </div>
        </div>
        
        <div className="card animate-slideUp" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#f0e6f9' }}>
              <svg className="w-6 h-6" style={{ color: '#8b4dad' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
                />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold" style={{ color: '#8b4dad' }}>{stats.critical}</div>
              <div className="text-sm text-text-secondary">Critical</div>
            </div>
          </div>
        </div>
        
        <div className="card animate-slideUp" style={{ animationDelay: '0.3s' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#fce4e4' }}>
              <svg className="w-6 h-6" style={{ color: '#dc3545' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" 
                />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold" style={{ color: '#dc3545' }}>{stats.high}</div>
              <div className="text-sm text-text-secondary">High Priority</div>
            </div>
          </div>
        </div>
        
        <div className="card animate-slideUp" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="w-12 h-12 bg-background rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" 
                />
              </svg>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-accent">{stats.open}</div>
              <div className="text-sm text-text-secondary">Open Items</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="card mb-6">
        <div className="space-y-4">
          <div className="relative">
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" 
              fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
              />
            </svg>
            <input
              type="text"
              placeholder="Search RAID items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10"
              style={{ paddingLeft: '2.5rem' }}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <select
              value={filter.type}
              onChange={(e) => setFilter({ ...filter, type: e.target.value })}
              className="form-input"
            >
              <option value="">All Types</option>
              <option value="Risk">Risk</option>
              <option value="Assumption">Assumption</option>
              <option value="Issue">Issue</option>
              <option value="Dependency">Dependency</option>
              <option value="Action">Action</option>
              <option value="Decision">Decision</option>
            </select>
            <select
              value={filter.priority}
              onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
              className="form-input"
            >
              <option value="">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium-High">Medium-High</option>
              <option value="Medium-Low">Medium-Low</option>
              <option value="Low">Low</option>
            </select>
            <select
              value={filter.status}
              onChange={(e) => setFilter({ ...filter, status: e.target.value })}
              className="form-input"
            >
              <option value="">All Status</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Closed">Closed</option>
              <option value="On Hold">On Hold</option>
            </select>
          </div>
        </div>
      </div>

      {/* RAID Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            className="card hover:shadow-lg transition-all cursor-pointer animate-slideUp"
            style={{ animationDelay: `${index * 0.05}s` }}
            onClick={() => setSelectedItem(item)}
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center type-${item.type.toLowerCase()}`}>
                  {typeIcons[item.type as keyof typeof typeIcons]}
                </div>
                <div>
                  <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">
                    {item.type}
                  </span>
                  <div className="text-sm font-semibold text-primary">{item.id}</div>
                </div>
              </div>
              <span className={`badge priority-${item.assessment.priority.toLowerCase().replace('-', '-')}`}>
                {item.assessment.priority}
              </span>
            </div>
            
            <h3 className="font-semibold text-lg text-text mb-2">{item.title}</h3>
            <p className="text-text-secondary text-sm mb-4 line-clamp-2">{item.description}</p>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Owner:</span>
                <span className="font-medium text-text">{item.owner}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">Status:</span>
                <span className={`badge status-${item.status.toLowerCase().replace(' ', '-')}`}>
                  {item.status}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary">RAID Level:</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-border rounded-full overflow-hidden">
                    <div 
                      className="h-full transition-all"
                      style={{
                        width: `${Math.min(item.assessment.raidLevel * 10, 100)}%`,
                        backgroundColor: item.assessment.raidLevel >= 8 ? '#dc3545' : 
                                       item.assessment.raidLevel >= 6 ? '#ffc107' : 
                                       item.assessment.raidLevel >= 4 ? '#42928b' : '#28a745'
                      }}
                    ></div>
                  </div>
                  <span className="font-semibold text-text">{item.assessment.raidLevel.toFixed(1)}</span>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-border flex gap-3">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  archiveItem(item.id);
                }}
                className="text-sm text-accent hover:text-accent-dark font-medium transition-colors"
              >
                Archive
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm('Are you sure you want to delete this item?')) {
                    deleteItem(item.id);
                  }
                }}
                className="text-sm text-red-600 hover:text-red-800 font-medium transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="card text-center py-12">
          <div className="text-text-light mb-4">
            <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
              />
            </svg>
          </div>
          <p className="text-text text-lg font-medium">No RAID items found</p>
          <p className="text-text-secondary mt-2">
            {searchQuery || filter.type || filter.priority || filter.status 
              ? 'Try adjusting your filters or search query'
              : 'Create your first item to get started'}
          </p>
          {!showForm && (
            <button
              onClick={() => setShowForm(true)}
              className="btn btn-primary mt-4"
            >
              Create First Item
            </button>
          )}
        </div>
      )}
    </div>
  );
}