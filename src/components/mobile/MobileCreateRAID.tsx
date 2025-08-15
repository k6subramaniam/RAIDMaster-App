import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Calendar, User, Tag, AlertTriangle } from 'lucide-react';
import { useRAIDStore } from '../../store/raidStore';

interface MobileCreateRAIDProps {
  onClose: () => void;
}

const MobileCreateRAID: React.FC<MobileCreateRAIDProps> = ({ onClose }) => {
  const { addItem } = useRAIDStore();
  const [formData, setFormData] = useState({
    type: 'Risk',
    title: '',
    description: '',
    owner: '',
    status: 'Open',
    dueDate: '',
    tags: [] as string[],
    priority: 'Medium',
    likelihood: 3,
    impactScore: 5,
    mitigationPlan: ''
  });
  const [newTag, setNewTag] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addItem({
      ...formData,
      dateCreated: new Date(),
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

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData({ ...formData, tags: [...formData.tags, newTag.trim()] });
      setNewTag('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData({ ...formData, tags: formData.tags.filter(t => t !== tag) });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: '100%' }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: '100%' }}
      className="fixed inset-0 bg-[var(--bg-primary)] z-[2000] flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[var(--border-subtle)]">
        <h1 className="text-title font-bold">Create RAID Item</h1>
        <button
          onClick={onClose}
          className="p-2 rounded-lg active:bg-[var(--bg-hover)]"
        >
          <X size={24} />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Type Selection */}
        <div>
          <label className="text-caption text-[var(--text-tertiary)] mb-2 block">Type</label>
          <div className="grid grid-cols-2 gap-2">
            {['Risk', 'Issue', 'Assumption', 'Dependency'].map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setFormData({ ...formData, type })}
                className={`p-3 rounded-xl border transition-all ${
                  formData.type === type
                    ? 'bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] border-transparent text-white'
                    : 'bg-[var(--bg-card)] border-[var(--border-subtle)]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <div>
          <label className="text-caption text-[var(--text-tertiary)] mb-2 block">Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl focus:border-[var(--accent-primary)] focus:outline-none"
            placeholder="Enter a descriptive title"
          />
        </div>

        {/* Description */}
        <div>
          <label className="text-caption text-[var(--text-tertiary)] mb-2 block">Description *</label>
          <textarea
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl focus:border-[var(--accent-primary)] focus:outline-none resize-none"
            rows={4}
            placeholder="Describe the RAID item in detail"
          />
        </div>

        {/* Owner */}
        <div>
          <label className="text-caption text-[var(--text-tertiary)] mb-2 block">
            <User size={16} className="inline mr-1" />
            Owner *
          </label>
          <input
            type="text"
            required
            value={formData.owner}
            onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
            className="w-full p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl focus:border-[var(--accent-primary)] focus:outline-none"
            placeholder="Responsible person"
          />
        </div>

        {/* Status & Priority */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-caption text-[var(--text-tertiary)] mb-2 block">Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl focus:border-[var(--accent-primary)] focus:outline-none"
            >
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          
          <div>
            <label className="text-caption text-[var(--text-tertiary)] mb-2 block">Priority</label>
            <select
              value={formData.priority}
              onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              className="w-full p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl focus:border-[var(--accent-primary)] focus:outline-none"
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
          <label className="text-caption text-[var(--text-tertiary)] mb-2 block">
            <Calendar size={16} className="inline mr-1" />
            Due Date
          </label>
          <input
            type="date"
            value={formData.dueDate}
            onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
            className="w-full p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl focus:border-[var(--accent-primary)] focus:outline-none"
          />
        </div>

        {/* Assessment Scores */}
        <div className="space-y-3">
          <h3 className="font-medium">
            <AlertTriangle size={16} className="inline mr-1" />
            Assessment
          </h3>
          
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-caption text-[var(--text-tertiary)]">Likelihood</label>
              <span className="text-caption font-medium">{formData.likelihood}/5</span>
            </div>
            <input
              type="range"
              min="1"
              max="5"
              value={formData.likelihood}
              onChange={(e) => setFormData({ ...formData, likelihood: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>
          
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-caption text-[var(--text-tertiary)]">Impact Score</label>
              <span className="text-caption font-medium">{formData.impactScore}/10</span>
            </div>
            <input
              type="range"
              min="1"
              max="10"
              value={formData.impactScore}
              onChange={(e) => setFormData({ ...formData, impactScore: parseInt(e.target.value) })}
              className="w-full"
            />
          </div>
        </div>

        {/* Mitigation Plan */}
        <div>
          <label className="text-caption text-[var(--text-tertiary)] mb-2 block">Mitigation Plan</label>
          <textarea
            value={formData.mitigationPlan}
            onChange={(e) => setFormData({ ...formData, mitigationPlan: e.target.value })}
            className="w-full p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl focus:border-[var(--accent-primary)] focus:outline-none resize-none"
            rows={3}
            placeholder="Describe mitigation strategies"
          />
        </div>

        {/* Tags */}
        <div>
          <label className="text-caption text-[var(--text-tertiary)] mb-2 block">
            <Tag size={16} className="inline mr-1" />
            Tags
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
              className="flex-1 p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl focus:border-[var(--accent-primary)] focus:outline-none"
              placeholder="Add a tag"
            />
            <button
              type="button"
              onClick={addTag}
              className="p-3 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl active:bg-[var(--bg-hover)]"
            >
              <Plus size={20} />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.tags.map((tag, index) => (
              <span
                key={index}
                onClick={() => removeTag(tag)}
                className="chip active cursor-pointer"
              >
                {tag}
                <X size={14} className="ml-1" />
              </span>
            ))}
          </div>
        </div>
      </form>

      {/* Actions */}
      <div className="p-4 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] safe-bottom">
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="btn btn-primary flex-1"
          >
            Create Item
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MobileCreateRAID;