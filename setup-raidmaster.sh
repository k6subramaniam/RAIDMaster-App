#!/bin/bash

echo "Setting up RAIDMaster project..."
cd /home/user/webapp/raidmaster

# Create all source files
echo "Creating source files..."

# Create a complete single-file version for now
cat > src/App.tsx << 'EOF'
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
EOF

# Create styles
cat > src/App.css << 'EOF'
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

input, select, textarea {
  font-family: inherit;
}

input:focus, select:focus, textarea:focus {
  outline: 2px solid #224292;
  outline-offset: 2px;
}

button {
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s;
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .container {
    padding: 1rem;
  }
  
  table {
    font-size: 0.875rem;
  }
  
  th, td {
    padding: 0.5rem !important;
  }
}
EOF

# Update index.html
cat > index.html << 'EOF'
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
    <meta name="theme-color" content="#224292" />
    <meta name="description" content="Professional-grade program management tool for RAID items" />
    
    <!-- PWA Meta Tags -->
    <link rel="manifest" href="/manifest.json" />
    <meta name="mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="default" />
    <meta name="apple-mobile-web-app-title" content="RAIDMaster" />
    
    <title>RAIDMaster - RAID Management System</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
EOF

# Update vite config
cat > vite.config.ts << 'EOF'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
EOF

# Create manifest
cat > public/manifest.json << 'EOF'
{
  "name": "RAIDMaster",
  "short_name": "RAIDMaster",
  "description": "Professional-grade program management tool for RAID items",
  "theme_color": "#224292",
  "background_color": "#F0F3FA",
  "display": "standalone",
  "orientation": "portrait",
  "scope": "/",
  "start_url": "/",
  "icons": [
    {
      "src": "icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ],
  "categories": ["productivity", "business"],
  "prefer_related_applications": false
}
EOF

echo "Setup complete!"