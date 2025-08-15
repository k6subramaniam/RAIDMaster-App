import React from 'react';
import { formatDate, getPriorityColor } from '../lib/utils';

export default function ItemDetail({ item, onBack }) {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <button onClick={onBack} className="text-gray-600 hover:text-gray-900">
          ← Back to Dashboard
        </button>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-sm font-medium text-gray-500">{item.id}</span>
            <h1 className="text-3xl font-bold mt-2">{item.title}</h1>
          </div>
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getPriorityColor(item.assessment.priority)}`}>
            {item.assessment.priority}
          </span>
        </div>
        
        <p className="text-gray-700 mb-6">{item.description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Details</h3>
            <div className="space-y-2 text-sm">
              <div><span className="text-gray-500">Type:</span> {item.type}</div>
              <div><span className="text-gray-500">Status:</span> {item.status}</div>
              <div><span className="text-gray-500">Owner:</span> {item.owner}</div>
              <div><span className="text-gray-500">Workstream:</span> {item.workstream}</div>
              <div><span className="text-gray-500">Response Type:</span> {item.responseType}</div>
              <div><span className="text-gray-500">Date Identified:</span> {formatDate(item.dateIdentified)}</div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">Assessment</h3>
            <div className="space-y-2 text-sm">
              <div><span className="text-gray-500">Probability:</span> {item.assessment.probability}/5</div>
              <div><span className="text-gray-500">Average Severity:</span> {item.assessment.averageSeverity.toFixed(2)}/5</div>
              <div><span className="text-gray-500">RAID Level:</span> {item.assessment.raidLevel.toFixed(2)}/25</div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-2">Governance</h3>
            <div className="space-y-2 text-sm">
              <div><span className="text-gray-500">Decision Authority:</span> {item.governance.decisionAuthority}</div>
              <div><span className="text-gray-500">Response Timeline:</span> {item.governance.responseTimeline}</div>
              <div><span className="text-gray-500">Escalation Path:</span> {item.governance.escalationPath}</div>
              <div>
                <span className="text-gray-500">Communication:</span>
                <ul className="mt-1">
                  {item.governance.communication.map((comm, idx) => (
                    <li key={idx}>• {comm}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="font-semibold mb-4">History</h3>
        <div className="space-y-2">
          {item.history.map((log) => (
            <div key={log.id} className="text-sm">
              <span className="font-medium">{log.action}</span>
              <span className="text-gray-500 ml-2">
                by {log.user} on {formatDate(log.timestamp)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
