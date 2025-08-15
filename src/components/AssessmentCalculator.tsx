import React from 'react';
import { calculateAverageSeverity, calculateRAIDLevel, getPriority, getPriorityColor } from '../lib/utils';

export default function AssessmentCalculator({ assessment, onChange }) {
  const categories = [
    { key: 'budget', label: 'Budget' },
    { key: 'schedule', label: 'Schedule' },
    { key: 'benefits', label: 'Benefits' },
    { key: 'scope', label: 'Scope' },
    { key: 'customerExperience', label: 'Customer Experience' },
    { key: 'systems', label: 'Systems' },
    { key: 'regulatory', label: 'Regulatory' },
    { key: 'brand', label: 'Brand' },
    { key: 'healthSafety', label: 'Health & Safety' }
  ];

  const updateAssessment = (field, value) => {
    let newAssessment = { ...assessment };
    
    if (field === 'probability') {
      newAssessment.probability = value;
    } else {
      newAssessment.severity[field] = value;
    }
    
    newAssessment.averageSeverity = calculateAverageSeverity(newAssessment.severity);
    newAssessment.raidLevel = calculateRAIDLevel(newAssessment.probability, newAssessment.averageSeverity);
    newAssessment.priority = getPriority(newAssessment.raidLevel);
    
    onChange(newAssessment);
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Risk Assessment</h3>
      
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">
          Probability: {assessment.probability}/5
        </label>
        <input
          type="range"
          min="1"
          max="5"
          value={assessment.probability}
          onChange={(e) => updateAssessment('probability', parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Rare</span>
          <span>Unlikely</span>
          <span>Possible</span>
          <span>Likely</span>
          <span>Almost Certain</span>
        </div>
      </div>
      
      <div className="space-y-4">
        <h4 className="font-medium">Impact Severity</h4>
        {categories.map(({ key, label }) => (
          <div key={key}>
            <label className="block text-sm font-medium mb-1">
              {label}: {assessment.severity[key]}/5
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={assessment.severity[key]}
              onChange={(e) => updateAssessment(key, parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="text-sm text-gray-500">Average Severity</span>
            <p className="font-semibold">{assessment.averageSeverity.toFixed(2)}</p>
          </div>
          <div>
            <span className="text-sm text-gray-500">RAID Level</span>
            <p className="font-semibold">{assessment.raidLevel.toFixed(2)}</p>
          </div>
          <div className="col-span-2">
            <span className="text-sm text-gray-500">Priority</span>
            <p className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mt-1 ${getPriorityColor(assessment.priority)}`}>
              {assessment.priority}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
