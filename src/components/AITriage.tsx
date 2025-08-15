import React, { useState } from 'react';
import { useRAIDStore } from '../store/raidStore';

const AITriage: React.FC = () => {
  const { addItem } = useRAIDStore();
  const [inputText, setInputText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleProcessText = async () => {
    if (!inputText.trim() && !selectedFile) return;
    
    setIsProcessing(true);
    
    // Simulate AI processing
    setTimeout(() => {
      // Mock AI suggestions based on input
      const mockSuggestions = [
        {
          id: 'ai-1',
          type: 'Risk',
          title: 'SAP Integration Delays',
          description: 'Potential delays in SAP integration due to technical complexities',
          owner: 'Technical Lead',
          priority: 'High',
          probability: 7,
          severity: 8,
          confidence: 85,
          reasoning: 'Keywords detected: "SAP", "integration", "technical". Historical data shows similar items had high impact.',
          isDuplicate: false
        },
        {
          id: 'ai-2',
          type: 'Dependency',
          title: 'Third-party API Availability',
          description: 'Project depends on external API service availability',
          owner: 'Integration Team',
          priority: 'Medium-High',
          probability: 5,
          severity: 7,
          confidence: 72,
          reasoning: 'Identified external dependency pattern. Suggested medium-high priority based on project timeline.',
          isDuplicate: false
        },
        {
          id: 'ai-3',
          type: 'Issue',
          title: 'Resource Allocation Conflict',
          description: 'Competing priorities for shared resources across workstreams',
          owner: 'Program Manager',
          priority: 'Medium-High',
          probability: 6,
          severity: 6,
          confidence: 78,
          reasoning: 'Resource conflict pattern detected. Common issue in multi-workstream programs.',
          isDuplicate: true,
          similarTo: 'I-045'
        }
      ];
      
      setSuggestions(mockSuggestions);
      setIsProcessing(false);
    }, 2000);
  };

  const acceptSuggestion = (suggestion: any) => {
    const newItem = {
      type: suggestion.type,
      title: suggestion.title,
      description: suggestion.description,
      owner: suggestion.owner,
      workstream: 'Main',
      status: 'Open' as const,
      assessment: {
        probability: suggestion.probability,
        severities: {
          budget: Math.floor(Math.random() * 5) + 5,
          schedule: suggestion.severity,
          benefits: Math.floor(Math.random() * 5) + 3,
          scope: Math.floor(Math.random() * 5) + 4,
          customerExperience: Math.floor(Math.random() * 5) + 2,
          systems: Math.floor(Math.random() * 5) + 6,
          regulatory: Math.floor(Math.random() * 5) + 1,
          brand: Math.floor(Math.random() * 5) + 3,
          safety: Math.floor(Math.random() * 5) + 1,
        },
        averageSeverity: suggestion.severity,
        raidLevel: suggestion.probability * suggestion.severity / 10,
        priority: suggestion.priority
      }
    };
    
    addItem(newItem);
    
    // Remove accepted suggestion
    setSuggestions(suggestions.filter(s => s.id !== suggestion.id));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      // Simulate reading file content
      const reader = new FileReader();
      reader.onload = (event) => {
        setInputText(event.target?.result as string || '');
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">AI-Powered RAID Triage</h1>
        <p className="text-text-secondary">
          Extract RAID items from unstructured text using artificial intelligence
        </p>
      </div>

      {/* Input Section */}
      <div className="dark-card mb-6">
        <h3 className="text-lg font-semibold text-white mb-4">Input Source</h3>
        
        {/* Text Input */}
        <div className="mb-4">
          <label className="block text-sm text-text-secondary mb-2">
            Paste text (meeting notes, emails, documents)
          </label>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste your unstructured text here..."
            className="w-full h-32 p-3 bg-background-secondary border border-border rounded-lg text-white placeholder-text-muted"
          />
        </div>

        {/* File Upload */}
        <div className="mb-4">
          <label className="block text-sm text-text-secondary mb-2">
            Or upload a document
          </label>
          <div className="relative">
            <input
              type="file"
              accept=".txt,.doc,.docx,.pdf"
              onChange={handleFileUpload}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="flex items-center gap-3 p-3 bg-background-secondary border border-border rounded-lg cursor-pointer hover:border-primary transition-colors"
            >
              <svg className="w-5 h-5 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" 
                />
              </svg>
              <span className="text-text-secondary">
                {selectedFile ? selectedFile.name : 'Choose file or drag and drop'}
              </span>
            </label>
          </div>
        </div>

        {/* Process Button */}
        <button
          onClick={handleProcessText}
          disabled={isProcessing || (!inputText.trim() && !selectedFile)}
          className={`btn-primary w-full justify-center ${
            isProcessing ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          {isProcessing ? (
            <>
              <svg className="animate-spin w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" 
                />
              </svg>
              <span>Processing with AI...</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
                />
              </svg>
              <span>Analyze with AI</span>
            </>
          )}
        </button>
      </div>

      {/* AI Suggestions */}
      {suggestions.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-white">AI Suggestions</h3>
          <p className="text-sm text-text-secondary">
            Review and accept the AI-identified RAID items below
          </p>

          {suggestions.map((suggestion) => (
            <div key={suggestion.id} className="dark-card">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 text-xs font-semibold rounded-lg ${
                    suggestion.type === 'Risk' ? 'bg-status-error/20 text-status-error' :
                    suggestion.type === 'Issue' ? 'bg-status-warning/20 text-status-warning' :
                    suggestion.type === 'Dependency' ? 'bg-status-info/20 text-status-info' :
                    'bg-primary/20 text-primary'
                  }`}>
                    {suggestion.type}
                  </span>
                  <span className={`priority-${suggestion.priority.toLowerCase().replace(' ', '-')}`}>
                    {suggestion.priority}
                  </span>
                  {suggestion.isDuplicate && (
                    <span className="px-2 py-1 text-xs bg-status-warning/20 text-status-warning rounded">
                      Potential Duplicate of {suggestion.similarTo}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-muted">
                    {suggestion.confidence}% confidence
                  </span>
                </div>
              </div>

              <h4 className="text-white font-medium mb-2">{suggestion.title}</h4>
              <p className="text-text-secondary text-sm mb-3">{suggestion.description}</p>

              <div className="bg-background-secondary rounded-lg p-3 mb-3">
                <p className="text-xs text-text-muted mb-1">AI Reasoning:</p>
                <p className="text-xs text-text-secondary">{suggestion.reasoning}</p>
              </div>

              <div className="grid grid-cols-3 gap-3 mb-4 text-sm">
                <div>
                  <span className="text-text-muted">Owner:</span>
                  <span className="text-white ml-2">{suggestion.owner}</span>
                </div>
                <div>
                  <span className="text-text-muted">Probability:</span>
                  <span className="text-white ml-2">{suggestion.probability}/10</span>
                </div>
                <div>
                  <span className="text-text-muted">Severity:</span>
                  <span className="text-white ml-2">{suggestion.severity}/10</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => acceptSuggestion(suggestion)}
                  className="btn-primary"
                  disabled={suggestion.isDuplicate}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{suggestion.isDuplicate ? 'Review Duplicate' : 'Accept & Create'}</span>
                </button>
                <button
                  onClick={() => setSuggestions(suggestions.filter(s => s.id !== suggestion.id))}
                  className="btn-secondary"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  <span>Dismiss</span>
                </button>
                <button className="btn-secondary">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" 
                    />
                  </svg>
                  <span>Edit</span>
                </button>
              </div>
            </div>
          ))}

          <div className="flex justify-between items-center pt-4">
            <button className="btn-primary">
              Accept All Non-Duplicates
            </button>
            <button className="btn-secondary">
              Export to Review
            </button>
          </div>
        </div>
      )}

      {/* AI Capabilities Info */}
      <div className="dark-card mt-8">
        <h3 className="text-sm font-semibold text-primary mb-3">AI Capabilities</h3>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="flex items-start gap-2">
            <svg className="w-4 h-4 text-status-success mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-text-secondary">Automatic categorization of RAID types</span>
          </div>
          <div className="flex items-start gap-2">
            <svg className="w-4 h-4 text-status-success mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-text-secondary">Priority and severity assessment</span>
          </div>
          <div className="flex items-start gap-2">
            <svg className="w-4 h-4 text-status-success mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-text-secondary">Duplicate detection and prevention</span>
          </div>
          <div className="flex items-start gap-2">
            <svg className="w-4 h-4 text-status-success mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-text-secondary">Owner suggestion based on context</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AITriage;