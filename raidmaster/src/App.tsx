import React, { useState } from 'react';
import './App.css';

// Types
type RAIDType = 'Risk' | 'Action' | 'Issue' | 'Decision';
type Priority = 'Low' | 'Medium-Low' | 'Medium-High' | 'High' | 'Critical';

interface RAIDItem {
  id: string;
  title: string;
  description: string;
  type: RAIDType;
  owner: string;
  workstream: string;
  status: string;
  priority: Priority;
  dateIdentified: Date;
  raidLevel: number;
}

function App() {
  const [items, setItems] = useState<RAIDItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'Risk' as RAIDType,
    owner: '',
    workstream: '',
    probability: 3,
    severity: 3
  });

  const calculatePriority = (level: number): Priority => {
    if (level <= 4) return 'Low';
    if (level <= 9) return 'Medium-Low';
    if (level <= 14) return 'Medium-High';
    if (level <= 20) return 'High';
    return 'Critical';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const raidLevel = formData.probability * formData.severity;
    const newItem: RAIDItem = {
      id: `${formData.type[0]}-${String(items.length + 1).padStart(3, '0')}`,
      title: formData.title,
      description: formData.description,
      type: formData.type,
      owner: formData.owner,
      workstream: formData.workstream,
      status: 'Open',
      priority: calculatePriority(raidLevel),
      dateIdentified: new Date(),
      raidLevel
    };
    setItems([...items, newItem]);
    setShowForm(false);
    setFormData({
      title: '',
      description: '',
      type: 'Risk',
      owner: '',
      workstream: '',
      probability: 3,
      severity: 3
    });
  };

  const getPriorityColor = (priority: Priority) => {
    const colors = {
      'Low': '#10b981',
      'Medium-Low': '#eab308',
      'Medium-High': '#f97316',
      'High': '#ef4444',
      'Critical': '#a855f7'
    };
    return colors[priority];
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-[#224292] text-white p-4">
        <h1 className="text-2xl font-bold">RAIDMaster</h1>
        <p className="text-sm opacity-90">Professional RAID Management System</p>
      </header>

      <main className="container mx-auto p-4">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-xl font-semibold">Dashboard</h2>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-[#224292] text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            {showForm ? 'Cancel' : '+ New RAID Item'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-lg font-semibold mb-4">Create New RAID Item</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full p-2 border rounded h-24"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value as RAIDType})}
                    className="w-full p-2 border rounded"
                  >
                    <option value="Risk">Risk</option>
                    <option value="Action">Action</option>
                    <option value="Issue">Issue</option>
                    <option value="Decision">Decision</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">Owner</label>
                  <input
                    type="text"
                    required
                    value={formData.owner}
                    onChange={(e) => setFormData({...formData, owner: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Workstream</label>
                  <input
                    type="text"
                    required
                    value={formData.workstream}
                    onChange={(e) => setFormData({...formData, workstream: e.target.value})}
                    className="w-full p-2 border rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Probability (1-5): {formData.probability}
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    value={formData.probability}
                    onChange={(e) => setFormData({...formData, probability: parseInt(e.target.value)})}
                    className="w-full"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  Severity (1-5): {formData.severity}
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={formData.severity}
                  onChange={(e) => setFormData({...formData, severity: parseInt(e.target.value)})}
                  className="w-full"
                />
              </div>

              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border rounded hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#224292] text-white rounded hover:bg-blue-700"
                >
                  Create Item
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {items.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              <p>No RAID items yet</p>
              <button
                onClick={() => setShowForm(true)}
                className="mt-2 text-[#224292] hover:underline"
              >
                Create your first RAID item
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left">ID</th>
                    <th className="px-4 py-2 text-left">Title</th>
                    <th className="px-4 py-2 text-left">Type</th>
                    <th className="px-4 py-2 text-left">Priority</th>
                    <th className="px-4 py-2 text-left">Owner</th>
                    <th className="px-4 py-2 text-left">Workstream</th>
                    <th className="px-4 py-2 text-left">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-2 font-mono text-sm">{item.id}</td>
                      <td className="px-4 py-2">{item.title}</td>
                      <td className="px-4 py-2">{item.type}</td>
                      <td className="px-4 py-2">
                        <span
                          className="px-2 py-1 rounded text-white text-sm"
                          style={{ backgroundColor: getPriorityColor(item.priority) }}
                        >
                          {item.priority}
                        </span>
                      </td>
                      <td className="px-4 py-2">{item.owner}</td>
                      <td className="px-4 py-2">{item.workstream}</td>
                      <td className="px-4 py-2">{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
