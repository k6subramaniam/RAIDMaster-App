import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useRAIDStore } from '../../store/raidStore';

interface CreateRAIDPageProps {
  onClose: () => void;
}

const CreateRAIDPage: React.FC<CreateRAIDPageProps> = ({ onClose }) => {
  const { addItem } = useRAIDStore();
  const [formData, setFormData] = useState({
    type: 'Risk',
    title: '',
    description: '',
    owner: '',
    status: 'Open',
    dueDate: '',
    priority: 'Medium',
    likelihood: 3,
    impactScore: 5,
    mitigationPlan: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addItem({
      ...formData,
      dateCreated: new Date(),
      tags: [],
      assessment: {
        priority: formData.priority as any,
        likelihood: formData.likelihood,
        impactScore: formData.impactScore,
        mitigationPlan: formData.mitigationPlan,
        riskScore: formData.likelihood * formData.impactScore / 5
      }
    });
    
    onClose();
  };

  return (
    <motion.div
      className="h-full bg-black overflow-y-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <form onSubmit={handleSubmit} className="p-5 pb-20 space-y-5">
        {/* Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-3">Type</label>
          <div className="grid grid-cols-2 gap-3">
            {['Risk', 'Issue', 'Assumption', 'Dependency'].map(type => (
              <motion.button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, type })}
                className={`p-4 rounded-xl font-medium transition-all ${
                  formData.type === type
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                    : 'bg-white/5 text-gray-400 border border-white/10'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {type === 'Risk' ? '⚠️' : type === 'Issue' ? '🔧' : type === 'Assumption' ? '💭' : '🔗'}
                <span className="ml-2">{type}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-orange-500/50 focus:outline-none transition-colors"
            placeholder="Enter a descriptive title"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Description *</label>
          <textarea
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-orange-500/50 focus:outline-none transition-colors resize-none"
            rows={4}
            placeholder="Describe in detail..."
          />
        </div>

        {/* Owner */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Owner *</label>
          <input
            type="text"
            required
            value={formData.owner}
            onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-orange-500/50 focus:outline-none transition-colors"
            placeholder="Responsible person"
          />
        </div>

        {/* Status & Priority */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-orange-500/50 focus:outline-none transition-colors"
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">Priority</label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-orange-500/50 focus:outline-none transition-colors"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
              <option value="Critical">Critical</option>
            </select>
          </div>
        </div>

        {/* Due Date */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Due Date</label>
          <input
            type="date"
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:border-orange-500/50 focus:outline-none transition-colors"
          />
        </div>

        {/* Assessment */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-400">Assessment</h3>
          
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm text-gray-500">Likelihood</label>
              <span className="text-sm text-white font-medium">{formData.likelihood}/5</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={formData.likelihood}
              onChange={(e) => setFormData({ ...formData, likelihood: parseInt(e.target.value) })}
              className="w-full accent-orange-500"
            />
          </div>
          
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm text-gray-500">Impact Score</label>
              <span className="text-sm text-white font-medium">{formData.impactScore}/10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={formData.impactScore}
              onChange={(e) => setFormData({ ...formData, impactScore: parseInt(e.target.value) })}
              className="w-full accent-orange-500"
            />
          </div>
        </div>

        {/* Mitigation Plan */}
        <div>
          <label className="block text-sm font-medium text-gray-400 mb-2">Mitigation Plan</label>
          <textarea
            value={formData.mitigationPlan}
            onChange={(e) => setFormData({ ...formData, mitigationPlan: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-orange-500/50 focus:outline-none transition-colors resize-none"
            rows={3}
            placeholder="Describe mitigation strategies..."
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-5">
          <motion.button
            type="button"
            onClick={onClose}
            className="flex-1 py-3 bg-white/5 text-gray-400 rounded-xl font-medium border border-white/10"
            whileTap={{ scale: 0.95 }}
          >
            Cancel
          </motion.button>
          <motion.button
            type="submit"
            className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl font-medium"
            whileTap={{ scale: 0.95 }}
          >
            Create Item
          </motion.button>
        </div>
      </form>
    </motion.div>
  );
};

export default CreateRAIDPage;