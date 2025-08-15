import React, { useState } from 'react';
import { useRAIDStore } from '../store/raidStore';
import RAIDForm from './RAIDForm';
import ItemDetail from './ItemDetail';
import { getPriorityColor } from '../lib/utils';

export default function Dashboard() {
  const { items, deleteItem, archiveItem } = useRAIDStore();
  const [showForm, setShowForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [filter, setFilter] = useState({ type: '', priority: '', status: '' });

  const filteredItems = items.filter(item => {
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
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">RAID Dashboard</h2>
        <button
          onClick={() => setShowForm(true)}
          className="px-4 py-2 text-white rounded-md hover:opacity-90"
          style={{ backgroundColor: '#224292' }}
        >
          + New RAID Item
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-2xl font-bold">{stats.total}</div>
          <div className="text-gray-500">Total Items</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-2xl font-bold text-purple-600">{stats.critical}</div>
          <div className="text-gray-500">Critical</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-2xl font-bold text-red-600">{stats.high}</div>
          <div className="text-gray-500">High Priority</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-2xl font-bold text-blue-600">{stats.open}</div>
          <div className="text-gray-500">Open</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <select
            value={filter.type}
            onChange={(e) => setFilter({ ...filter, type: e.target.value })}
            className="px-3 py-2 border rounded-md"
          >
            <option value="">All Types</option>
            <option value="Risk">Risk</option>
            <option value="Action">Action</option>
            <option value="Issue">Issue</option>
            <option value="Decision">Decision</option>
          </select>
          <select
            value={filter.priority}
            onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
            className="px-3 py-2 border rounded-md"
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
            className="px-3 py-2 border rounded-md"
          >
            <option value="">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Closed">Closed</option>
            <option value="On Hold">On Hold</option>
          </select>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-lg shadow hover:shadow-lg cursor-pointer"
            onClick={() => setSelectedItem(item)}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm font-medium text-gray-500">{item.id}</span>
              <span className={`px-2 py-1 text-xs rounded-full ${getPriorityColor(item.assessment.priority)}`}>
                {item.assessment.priority}
              </span>
            </div>
            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
            <div className="text-sm text-gray-500">
              <div>Type: {item.type}</div>
              <div>Owner: {item.owner}</div>
              <div>Status: {item.status}</div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  archiveItem(item.id);
                }}
                className="text-sm text-blue-600 hover:underline"
              >
                Archive
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm('Delete this item?')) {
                    deleteItem(item.id);
                  }
                }}
                className="text-sm text-red-600 hover:underline"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg">
          <p className="text-gray-500">No RAID items found. Create your first item to get started.</p>
        </div>
      )}
    </div>
  );
}
