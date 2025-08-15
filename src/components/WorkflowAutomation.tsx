import React, { useState } from 'react';

interface WorkflowRule {
  id: string;
  name: string;
  description: string;
  trigger: string;
  conditions: string[];
  actions: string[];
  enabled: boolean;
  lastTriggered?: Date;
  executionCount: number;
}

const WorkflowAutomation: React.FC = () => {
  const [workflows, setWorkflows] = useState<WorkflowRule[]>([
    {
      id: 'wf-001',
      name: 'Critical Risk Escalation',
      description: 'Automatically escalate critical risks to executive team',
      trigger: 'Risk Priority = Critical',
      conditions: ['RAID Level > 20', 'Status = Open'],
      actions: ['Send Email to Executives', 'Create Jira Ticket', 'Schedule Emergency Meeting'],
      enabled: true,
      lastTriggered: new Date('2024-08-14'),
      executionCount: 12
    },
    {
      id: 'wf-002',
      name: 'Overdue Item Alert',
      description: 'Send alerts for items past target resolution date',
      trigger: 'Daily at 9:00 AM',
      conditions: ['Target Date < Today', 'Status != Closed'],
      actions: ['Send Slack Alert', 'Update Dashboard', 'Notify Owner'],
      enabled: true,
      lastTriggered: new Date('2024-08-15'),
      executionCount: 45
    },
    {
      id: 'wf-003',
      name: 'Auto-assign Technical Issues',
      description: 'Route technical issues to appropriate team',
      trigger: 'New Issue Created',
      conditions: ['Category = Technical', 'Owner = Unassigned'],
      actions: ['Assign to Tech Lead', 'Add to Sprint Backlog', 'Send Teams Notification'],
      enabled: false,
      lastTriggered: new Date('2024-08-10'),
      executionCount: 8
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowRule | null>(null);

  const triggerTypes = [
    'Status Change',
    'Priority Change',
    'Time-based Schedule',
    'Threshold Breach',
    'New Item Created',
    'Item Updated',
    'SLA Warning',
    'Manual Trigger'
  ];

  const actionTypes = [
    'Send Email',
    'Send Slack Message',
    'Send Teams Message',
    'Create Jira Ticket',
    'Update Status',
    'Assign Owner',
    'Escalate to Manager',
    'Add Comment',
    'Generate Report',
    'Trigger Webhook'
  ];

  const toggleWorkflow = (id: string) => {
    setWorkflows(workflows.map(wf => 
      wf.id === id ? { ...wf, enabled: !wf.enabled } : wf
    ));
  };

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Workflow Automation</h1>
        <p className="text-text-secondary">
          Automate repetitive tasks and ensure consistent RAID management processes
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-6">
        <div className="dark-card">
          <div className="text-text-muted text-sm mb-1">Active Workflows</div>
          <div className="text-2xl font-bold text-white">
            {workflows.filter(w => w.enabled).length}
          </div>
        </div>
        <div className="dark-card">
          <div className="text-text-muted text-sm mb-1">Total Executions</div>
          <div className="text-2xl font-bold text-primary">
            {workflows.reduce((sum, w) => sum + w.executionCount, 0)}
          </div>
        </div>
        <div className="dark-card">
          <div className="text-text-muted text-sm mb-1">Last 24 Hours</div>
          <div className="text-2xl font-bold text-status-success">28</div>
        </div>
        <div className="dark-card">
          <div className="text-text-muted text-sm mb-1">Failed</div>
          <div className="text-2xl font-bold text-status-error">2</div>
        </div>
      </div>

      {/* Workflow List */}
      <div className="dark-card mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">Configured Workflows</h2>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="btn-primary"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Create Workflow</span>
          </button>
        </div>

        <div className="space-y-4">
          {workflows.map((workflow) => (
            <div 
              key={workflow.id}
              className="bg-background-secondary rounded-lg p-4 border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-white font-medium">{workflow.name}</h3>
                    <span className={`px-2 py-0.5 text-xs rounded font-medium ${
                      workflow.enabled 
                        ? 'bg-status-success/20 text-status-success' 
                        : 'bg-text-muted/20 text-text-muted'
                    }`}>
                      {workflow.enabled ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm">{workflow.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedWorkflow(workflow)}
                    className="p-2 hover:bg-background-card rounded-lg transition-colors"
                  >
                    <svg className="w-4 h-4 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" 
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" 
                      />
                    </svg>
                  </button>
                  <div className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={workflow.enabled}
                      onChange={() => toggleWorkflow(workflow.id)}
                    />
                    <span className="toggle-slider"></span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-3">
                <div>
                  <span className="text-text-muted text-xs">Trigger</span>
                  <div className="flex items-center gap-2 mt-1">
                    <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                        d="M13 10V3L4 14h7v7l9-11h-7z" 
                      />
                    </svg>
                    <span className="text-sm text-white">{workflow.trigger}</span>
                  </div>
                </div>
                <div>
                  <span className="text-text-muted text-xs">Conditions</span>
                  <div className="text-sm text-text-secondary mt-1">
                    {workflow.conditions.length} condition{workflow.conditions.length !== 1 ? 's' : ''}
                  </div>
                </div>
                <div>
                  <span className="text-text-muted text-xs">Actions</span>
                  <div className="text-sm text-text-secondary mt-1">
                    {workflow.actions.length} action{workflow.actions.length !== 1 ? 's' : ''}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-text-muted">
                <span>Executed {workflow.executionCount} times</span>
                {workflow.lastTriggered && (
                  <span>Last triggered {new Date(workflow.lastTriggered).toLocaleDateString()}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Workflow Templates */}
      <div className="dark-card">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Start Templates</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-background-secondary rounded-lg p-4 border border-border hover:border-primary/30 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-status-error/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-status-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Risk Escalation Chain</h3>
                <p className="text-text-secondary text-xs mb-2">
                  Multi-level escalation based on risk severity and time
                </p>
                <button className="text-primary text-xs font-medium hover:underline">
                  Use Template →
                </button>
              </div>
            </div>
          </div>

          <div className="bg-background-secondary rounded-lg p-4 border border-border hover:border-primary/30 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-status-warning/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-status-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">SLA Management</h3>
                <p className="text-text-secondary text-xs mb-2">
                  Monitor and alert on SLA breaches across all RAID items
                </p>
                <button className="text-primary text-xs font-medium hover:underline">
                  Use Template →
                </button>
              </div>
            </div>
          </div>

          <div className="bg-background-secondary rounded-lg p-4 border border-border hover:border-primary/30 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-status-info/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-status-info" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" 
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Daily Status Report</h3>
                <p className="text-text-secondary text-xs mb-2">
                  Automated daily summary of all RAID activities
                </p>
                <button className="text-primary text-xs font-medium hover:underline">
                  Use Template →
                </button>
              </div>
            </div>
          </div>

          <div className="bg-background-secondary rounded-lg p-4 border border-border hover:border-primary/30 transition-colors cursor-pointer">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-status-success/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-status-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-white font-medium mb-1">Auto-Resolution</h3>
                <p className="text-text-secondary text-xs mb-2">
                  Automatically close resolved items after verification
                </p>
                <button className="text-primary text-xs font-medium hover:underline">
                  Use Template →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Execution History */}
      <div className="dark-card mt-6">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Executions</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left p-3 text-xs font-semibold text-text-secondary">Workflow</th>
                <th className="text-left p-3 text-xs font-semibold text-text-secondary">Trigger</th>
                <th className="text-left p-3 text-xs font-semibold text-text-secondary">Status</th>
                <th className="text-left p-3 text-xs font-semibold text-text-secondary">Time</th>
                <th className="text-left p-3 text-xs font-semibold text-text-secondary">Duration</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border hover:bg-background-elevated">
                <td className="p-3 text-sm text-white">Critical Risk Escalation</td>
                <td className="p-3 text-sm text-text-secondary">Risk R-142 created</td>
                <td className="p-3">
                  <span className="px-2 py-1 text-xs bg-status-success/20 text-status-success rounded">
                    Success
                  </span>
                </td>
                <td className="p-3 text-sm text-text-secondary">2 hours ago</td>
                <td className="p-3 text-sm text-text-secondary">1.2s</td>
              </tr>
              <tr className="border-b border-border hover:bg-background-elevated">
                <td className="p-3 text-sm text-white">Overdue Item Alert</td>
                <td className="p-3 text-sm text-text-secondary">Scheduled</td>
                <td className="p-3">
                  <span className="px-2 py-1 text-xs bg-status-success/20 text-status-success rounded">
                    Success
                  </span>
                </td>
                <td className="p-3 text-sm text-text-secondary">5 hours ago</td>
                <td className="p-3 text-sm text-text-secondary">3.5s</td>
              </tr>
              <tr className="border-b border-border hover:bg-background-elevated">
                <td className="p-3 text-sm text-white">Auto-assign Technical Issues</td>
                <td className="p-3 text-sm text-text-secondary">Issue I-089 created</td>
                <td className="p-3">
                  <span className="px-2 py-1 text-xs bg-status-error/20 text-status-error rounded">
                    Failed
                  </span>
                </td>
                <td className="p-3 text-sm text-text-secondary">8 hours ago</td>
                <td className="p-3 text-sm text-text-secondary">0.8s</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default WorkflowAutomation;