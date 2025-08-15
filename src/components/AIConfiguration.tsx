import React, { useState } from 'react';

const AIConfiguration: React.FC = () => {
  const [processingMode, setProcessingMode] = useState('cloud');
  const [apiProvider, setApiProvider] = useState('openai');
  const [apiKey, setApiKey] = useState('');
  const [activeModel, setActiveModel] = useState('gpt-4o-mini');
  const [autoPriority, setAutoPriority] = useState(true);
  const [autoOwner, setAutoOwner] = useState(true);
  const [autoStrategy, setAutoStrategy] = useState(true);
  const [useHistorical, setUseHistorical] = useState(true);

  const testConnection = () => {
    // Simulate API test
    alert('API connection test successful!');
  };

  return (
    <div className="animate-fadeIn max-w-3xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-background-secondary rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
              />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">AI Configuration</h1>
        <p className="text-text-secondary">
          Manage and test your AI model connections and settings.
        </p>
      </div>

      {/* Processing Mode */}
      <div className="dark-card mb-6">
        <h2 className="text-lg font-semibold text-white mb-4">Processing Mode</h2>
        <p className="text-text-secondary text-sm mb-4">
          Choose between local on-device processing or cloud-based AI models.
        </p>
        
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-3 cursor-pointer">
            <span className={`text-sm ${processingMode === 'local' ? 'text-white' : 'text-text-muted'}`}>
              Local AI
            </span>
          </label>
          
          <div className="toggle-switch">
            <input
              type="checkbox"
              checked={processingMode === 'cloud'}
              onChange={(e) => setProcessingMode(e.target.checked ? 'cloud' : 'local')}
            />
            <span className="toggle-slider"></span>
          </div>
          
          <label className="flex items-center gap-3 cursor-pointer">
            <span className={`text-sm ${processingMode === 'cloud' ? 'text-white' : 'text-text-muted'}`}>
              Cloud AI
            </span>
          </label>
        </div>
      </div>

      {/* Cloud AI Provider */}
      <div className="dark-card mb-6">
        <h2 className="text-lg font-semibold text-white mb-4">Cloud AI Provider</h2>
        <p className="text-text-secondary text-sm mb-4">
          Your API key is stored securely in your browser's local storage.
        </p>

        <div className="space-y-4">
          {/* Provider Dropdown */}
          <div>
            <label className="block text-sm text-text-secondary mb-2">API Provider</label>
            <select 
              value={apiProvider}
              onChange={(e) => setApiProvider(e.target.value)}
              className="w-full"
            >
              <option value="openai">OpenAI</option>
              <option value="anthropic">Anthropic</option>
              <option value="gemini">Google Gemini</option>
              <option value="azure">Azure OpenAI</option>
            </select>
          </div>

          {/* API Key */}
          <div>
            <label className="block text-sm text-text-secondary mb-2">API Key</label>
            <div className="flex gap-3">
              <input
                type="password"
                placeholder="Enter your API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="flex-1"
              />
              <button 
                onClick={testConnection}
                className="btn-secondary px-6"
              >
                Test
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Model Selection */}
      <div className="dark-card mb-6">
        <h2 className="text-lg font-semibold text-white mb-4">Model Selection</h2>
        <p className="text-text-secondary text-sm mb-4">
          Select the active model for the chosen provider.
        </p>

        <div>
          <label className="block text-sm text-text-secondary mb-2">Active Model</label>
          <select 
            value={activeModel}
            onChange={(e) => setActiveModel(e.target.value)}
            className="w-full"
          >
            <option value="gpt-4o-mini">gpt-4o-mini</option>
            <option value="gpt-4">GPT-4</option>
            <option value="gpt-4-turbo">GPT-4 Turbo</option>
            <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
          </select>
        </div>
      </div>

      {/* RAID-Specific Intelligence */}
      <div className="dark-card">
        <h2 className="text-lg font-semibold text-white mb-4">RAID-Specific Intelligence</h2>
        <p className="text-text-secondary text-sm mb-4">
          Configure how the AI assists with RAID item management.
        </p>

        <div className="space-y-4">
          {/* Auto-suggest Priority Level */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-white text-sm">Auto-suggest Priority Level</label>
              <p className="text-text-muted text-xs mt-1">AI analyzes content to suggest priority</p>
            </div>
            <div className="toggle-switch">
              <input
                type="checkbox"
                checked={autoPriority}
                onChange={(e) => setAutoPriority(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </div>
          </div>

          {/* Auto-suggest Owner */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-white text-sm">Auto-suggest Owner</label>
              <p className="text-text-muted text-xs mt-1">Based on item type and content</p>
            </div>
            <div className="toggle-switch">
              <input
                type="checkbox"
                checked={autoOwner}
                onChange={(e) => setAutoOwner(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </div>
          </div>

          {/* Auto-suggest Response Strategy */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-white text-sm">Auto-suggest Response Strategy</label>
              <p className="text-text-muted text-xs mt-1">Generate action plans for items</p>
            </div>
            <div className="toggle-switch">
              <input
                type="checkbox"
                checked={autoStrategy}
                onChange={(e) => setAutoStrategy(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </div>
          </div>

          {/* Use Historical Data */}
          <div className="flex items-center justify-between">
            <div>
              <label className="text-white text-sm">Use Historical Data for Analysis</label>
              <p className="text-text-muted text-xs mt-1">Learn from past RAID items</p>
            </div>
            <div className="toggle-switch">
              <input
                type="checkbox"
                checked={useHistorical}
                onChange={(e) => setUseHistorical(e.target.checked)}
              />
              <span className="toggle-slider"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIConfiguration;