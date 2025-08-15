import React, { useState } from 'react';
import { useRAIDStore } from '../store/raidStore';
import AssessmentCalculator from './AssessmentCalculator';
import { calculateAverageSeverity, calculateRAIDLevel, getPriority } from '../lib/utils';

export default function RAIDForm({ onClose, editItem = null }: any) {
  const addItem = useRAIDStore(state => state.addItem);
  const updateItem = useRAIDStore(state => state.updateItem);
  
  const [formData, setFormData] = useState({
    title: editItem?.title || '',
    description: editItem?.description || '',
    type: editItem?.type || 'Risk',
    owner: editItem?.owner || '',
    workstream: editItem?.workstream || '',
    status: editItem?.status || 'Open',
    responseType: editItem?.responseType || 'Monitor',
    dateIdentified: editItem?.dateIdentified || new Date()
  });

  const [assessment, setAssessment] = useState(editItem?.assessment || {
    probability: 3,
    severity: {
      budget: 3,
      schedule: 3,
      benefits: 3,
      scope: 3,
      customerExperience: 3,
      systems: 3,
      regulatory: 3,
      brand: 3,
      healthSafety: 3
    },
    averageSeverity: 3,
    raidLevel: 9,
    priority: 'Medium-Low'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const item = {
      ...formData,
      assessment,
      governance: getGovernance(assessment.priority)
    };
    
    if (editItem) {
      updateItem(editItem.id, item);
    } else {
      addItem(item);
    }
    onClose();
  };

  const getGovernance = (priority) => {
    const governance = {
      'Low': {
        decisionAuthority: 'Team Lead',
        responseTimeline: '2 weeks',
        escalationPath: 'Workstream Lead',
        communication: ['Team Members']
      },
      'Medium-Low': {
        decisionAuthority: 'Workstream Lead',
        responseTimeline: '1 week',
        escalationPath: 'Program Manager',
        communication: ['Team Lead', 'Stakeholders']
      },
      'Medium-High': {
        decisionAuthority: 'Program Manager',
        responseTimeline: '3 days',
        escalationPath: 'Program Director',
        communication: ['Workstream Leads', 'Key Stakeholders']
      },
      'High': {
        decisionAuthority: 'Program Director',
        responseTimeline: '24 hours',
        escalationPath: 'Executive Committee',
        communication: ['Program Manager', 'All Workstream Leads', 'Executive Sponsors']
      },
      'Critical': {
        decisionAuthority: 'Executive Committee',
        responseTimeline: 'Immediate',
        escalationPath: 'C-Suite',
        communication: ['All Stakeholders', 'Board Members']
      }
    };
    return governance[priority];
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button onClick={onClose} className="text-gray-600 hover:text-gray-900">
          ← Back to Dashboard
        </button>
      </div>
      
      <h2 className="text-3xl font-bold mb-6">{editItem ? 'Edit' : 'Create New'} RAID Item</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold mb-4">Basic Information</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Type *</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                required
              >
                <option value="Risk">Risk</option>
                <option value="Action">Action</option>
                <option value="Issue">Issue</option>
                <option value="Decision">Decision</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Status *</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                required
              >
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Closed">Closed</option>
                <option value="On Hold">On Hold</option>
              </select>
            </div>
          </div>
          
          <div className="mt-4">
            <label className="block text-sm font-medium mb-1">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              required
            />
          </div>
          
          <div className="mt-4">
            <label className="block text-sm font-medium mb-1">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              rows={4}
              required
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium mb-1">Owner *</label>
              <input
                type="text"
                value={formData.owner}
                onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Workstream *</label>
              <input
                type="text"
                value={formData.workstream}
                onChange={(e) => setFormData({ ...formData, workstream: e.target.value })}
                className="w-full px-3 py-2 border rounded-md"
                required
              />
            </div>
          </div>
          
          <div className="mt-4">
            <label className="block text-sm font-medium mb-1">Response Type *</label>
            <select
              value={formData.responseType}
              onChange={(e) => setFormData({ ...formData, responseType: e.target.value })}
              className="w-full px-3 py-2 border rounded-md"
              required
            >
              <option value="Avoid">Avoid</option>
              <option value="Mitigate">Mitigate</option>
              <option value="Transfer">Transfer</option>
              <option value="Accept">Accept</option>
              <option value="Escalate">Escalate</option>
              <option value="Execute">Execute</option>
              <option value="Monitor">Monitor</option>
            </select>
          </div>
        </div>
        
        <AssessmentCalculator
          assessment={assessment}
          onChange={setAssessment}
        />
        
        <div className="flex justify-end gap-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border rounded-md hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-white rounded-md hover:opacity-90"
            style={{ backgroundColor: '#224292' }}
          >
            {editItem ? 'Update' : 'Create'} RAID Item
          </button>
        </div>
      </form>
    </div>
  );
}
