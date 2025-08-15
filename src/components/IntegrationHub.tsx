import React, { useState } from 'react';

interface Integration {
  id: string;
  name: string;
  type: string;
  status: 'connected' | 'disconnected' | 'error' | 'syncing';
  lastSync?: Date;
  itemsSynced: number;
  configuration: {
    url?: string;
    apiKey?: string;
    workspace?: string;
  };
  features: string[];
}

const IntegrationHub: React.FC = () => {
  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: 'int-001',
      name: 'Jira Cloud',
      type: 'jira',
      status: 'connected',
      lastSync: new Date('2024-08-15T10:30:00'),
      itemsSynced: 234,
      configuration: {
        url: 'https://company.atlassian.net',
        workspace: 'RAID-Project'
      },
      features: ['Two-way sync', 'Auto-create tickets', 'Status mapping', 'Comments sync']
    },
    {
      id: 'int-002',
      name: 'Microsoft Teams',
      type: 'teams',
      status: 'connected',
      lastSync: new Date('2024-08-15T11:45:00'),
      itemsSynced: 0,
      configuration: {
        workspace: 'Program Management'
      },
      features: ['Notifications', 'Daily summaries', 'Mention alerts', 'File sharing']
    },
    {
      id: 'int-003',
      name: 'ServiceNow',
      type: 'servicenow',
      status: 'error',
      lastSync: new Date('2024-08-14T18:00:00'),
      itemsSynced: 89,
      configuration: {
        url: 'https://company.service-now.com'
      },
      features: ['Incident creation', 'Change requests', 'CMDB integration', 'Workflow triggers']
    },
    {
      id: 'int-004',
      name: 'Slack',
      type: 'slack',
      status: 'disconnected',
      itemsSynced: 0,
      configuration: {},
      features: ['Channel notifications', 'Direct messages', 'Slash commands', 'Interactive buttons']
    }
  ]);

  const [selectedIntegration, setSelectedIntegration] = useState<Integration | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const availableIntegrations = [
    { id: 'monday', name: 'Monday.com', icon: '📋' },
    { id: 'asana', name: 'Asana', icon: '🎯' },
    { id: 'confluence', name: 'Confluence', icon: '📚' },
    { id: 'sharepoint', name: 'SharePoint', icon: '📁' },
    { id: 'power-bi', name: 'Power BI', icon: '📊' },
    { id: 'tableau', name: 'Tableau', icon: '📈' },
    { id: 'salesforce', name: 'Salesforce', icon: '☁️' },
    { id: 'github', name: 'GitHub', icon: '🐙' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'text-status-success';
      case 'error': return 'text-status-error';
      case 'syncing': return 'text-status-warning';
      default: return 'text-text-muted';
    }
  };

  const getIntegrationIcon = (type: string) => {
    const icons: Record<string, string> = {
      jira: '🎫',
      teams: '👥',
      servicenow: '🔧',
      slack: '💬',
      email: '📧',
      api: '🔌'
    };
    return icons[type] || '🔗';
  };

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Integration Hub</h1>
        <p className="text-text-secondary">
          Connect RAIDMaster with your existing tools and workflows
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="dark-card">
          <div className="text-text-muted text-sm mb-1">Active Integrations</div>
          <div className="text-2xl font-bold text-white">
            {integrations.filter(i => i.status === 'connected').length}
          </div>
        </div>
        <div className="dark-card">
          <div className="text-text-muted text-sm mb-1">Items Synced</div>
          <div className="text-2xl font-bold text-primary">
            {integrations.reduce((sum, i) => sum + i.itemsSynced, 0)}
          </div>
        </div>
        <div className="dark-card">
          <div className="text-text-muted text-sm mb-1">Last Sync</div>
          <div className="text-2xl font-bold text-white">5m ago</div>
        </div>
        <div className="dark-card">
          <div className="text-text-muted text-sm mb-1">Sync Errors</div>
          <div className="text-2xl font-bold text-status-error">
            {integrations.filter(i => i.status === 'error').length}
          </div>
        </div>
      </div>

      {/* Connected Integrations */}
      <div className="dark-card mb-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-white">Connected Systems</h2>
          <button 
            onClick={() => setShowAddModal(true)}
            className="btn-primary"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Add Integration</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {integrations.map((integration) => (
            <div 
              key={integration.id}
              className="bg-background-secondary rounded-lg p-4 border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{getIntegrationIcon(integration.type)}</div>
                  <div>
                    <h3 className="text-white font-medium">{integration.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`w-2 h-2 rounded-full ${
                        integration.status === 'connected' ? 'bg-status-success' :
                        integration.status === 'error' ? 'bg-status-error' :
                        integration.status === 'syncing' ? 'bg-status-warning animate-pulse' :
                        'bg-text-muted'
                      }`}></div>
                      <span className={`text-xs ${getStatusColor(integration.status)}`}>
                        {integration.status === 'connected' ? 'Connected' :
                         integration.status === 'error' ? 'Error' :
                         integration.status === 'syncing' ? 'Syncing...' :
                         'Disconnected'}
                      </span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedIntegration(integration)}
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
              </div>

              <div className="space-y-2 mb-3">
                {integration.configuration.url && (
                  <div className="text-xs">
                    <span className="text-text-muted">URL:</span>
                    <span className="text-text-secondary ml-2">{integration.configuration.url}</span>
                  </div>
                )}
                {integration.configuration.workspace && (
                  <div className="text-xs">
                    <span className="text-text-muted">Workspace:</span>
                    <span className="text-text-secondary ml-2">{integration.configuration.workspace}</span>
                  </div>
                )}
                {integration.lastSync && (
                  <div className="text-xs">
                    <span className="text-text-muted">Last sync:</span>
                    <span className="text-text-secondary ml-2">
                      {new Date(integration.lastSync).toLocaleString()}
                    </span>
                  </div>
                )}
                <div className="text-xs">
                  <span className="text-text-muted">Items synced:</span>
                  <span className="text-text-secondary ml-2">{integration.itemsSynced}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1 mb-3">
                {integration.features.map((feature, index) => (
                  <span 
                    key={index}
                    className="px-2 py-0.5 text-xs bg-background-card rounded text-text-secondary"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                {integration.status === 'connected' ? (
                  <>
                    <button className="btn-secondary text-xs py-1 px-3">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                          d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" 
                        />
                      </svg>
                      <span>Sync Now</span>
                    </button>
                    <button className="btn-secondary text-xs py-1 px-3">
                      <span>Disconnect</span>
                    </button>
                  </>
                ) : integration.status === 'error' ? (
                  <>
                    <button className="btn-secondary text-xs py-1 px-3 text-status-error border-status-error">
                      <span>Retry Connection</span>
                    </button>
                    <button className="btn-secondary text-xs py-1 px-3">
                      <span>View Logs</span>
                    </button>
                  </>
                ) : (
                  <button className="btn-primary text-xs py-1 px-3">
                    <span>Connect</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Available Integrations */}
      <div className="dark-card">
        <h2 className="text-lg font-semibold text-white mb-4">Available Integrations</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {availableIntegrations.map((integration) => (
            <button
              key={integration.id}
              className="bg-background-secondary rounded-lg p-4 border border-border hover:border-primary/30 transition-all hover:scale-105 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{integration.icon}</span>
                <span className="text-white text-sm font-medium">{integration.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* API Documentation */}
      <div className="dark-card mt-6">
        <h2 className="text-lg font-semibold text-white mb-4">API Access</h2>
        <div className="bg-background-secondary rounded-lg p-4 mb-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-white font-medium mb-1">REST API</h3>
              <p className="text-text-secondary text-sm">
                Full REST API access for custom integrations
              </p>
            </div>
            <span className="px-2 py-1 text-xs bg-status-success/20 text-status-success rounded">
              Available
            </span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted">Endpoint:</span>
              <code className="text-xs bg-background-card px-2 py-1 rounded text-primary">
                https://api.raidmaster.com/v1
              </code>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-text-muted">API Key:</span>
              <code className="text-xs bg-background-card px-2 py-1 rounded text-text-secondary">
                rm_live_xxxxxxxxxxx...
              </code>
              <button className="text-xs text-primary hover:underline">Copy</button>
            </div>
          </div>
          <div className="mt-3 flex gap-3">
            <button className="text-xs text-primary hover:underline">View Documentation</button>
            <button className="text-xs text-primary hover:underline">API Explorer</button>
            <button className="text-xs text-primary hover:underline">Generate New Key</button>
          </div>
        </div>

        <div className="bg-background-secondary rounded-lg p-4">
          <div className="flex justify-between items-start mb-3">
            <div>
              <h3 className="text-white font-medium mb-1">Webhooks</h3>
              <p className="text-text-secondary text-sm">
                Real-time event notifications to your systems
              </p>
            </div>
            <span className="px-2 py-1 text-xs bg-primary/20 text-primary rounded">
              3 Active
            </span>
          </div>
          <button className="btn-secondary text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span>Configure Webhooks</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default IntegrationHub;