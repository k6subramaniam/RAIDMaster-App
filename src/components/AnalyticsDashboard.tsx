import React, { useState, useEffect } from 'react';
import { useRAIDStore } from '../store/raidStore';

const AnalyticsDashboard: React.FC = () => {
  const { items } = useRAIDStore();
  const [timeRange, setTimeRange] = useState('7d');
  const [selectedMetric, setSelectedMetric] = useState('risk-score');

  // Calculate analytics
  const analytics = {
    totalRiskExposure: items.reduce((sum, item) => sum + (item.assessment?.raidLevel || 0), 0),
    averageResolutionTime: '4.2 days',
    trendsUp: Math.floor(items.length * 0.3),
    trendsDown: Math.floor(items.length * 0.5),
    trendsStable: Math.floor(items.length * 0.2),
    criticalItems: items.filter(i => i.assessment?.priority === 'Critical').length,
    overdueItems: Math.floor(items.length * 0.15),
    upcomingDeadlines: Math.floor(items.length * 0.25),
  };

  // Risk distribution by category
  const riskDistribution = {
    Technical: 35,
    Operational: 25,
    Financial: 20,
    Compliance: 15,
    Strategic: 5
  };

  // Monthly trend data
  const trendData = [
    { month: 'Jan', risks: 12, issues: 8, resolved: 15 },
    { month: 'Feb', risks: 15, issues: 10, resolved: 12 },
    { month: 'Mar', risks: 18, issues: 12, resolved: 20 },
    { month: 'Apr', risks: 14, issues: 9, resolved: 18 },
    { month: 'May', risks: 20, issues: 15, resolved: 22 },
    { month: 'Jun', risks: 16, issues: 11, resolved: 19 },
  ];

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
        <p className="text-text-secondary">
          Real-time insights and predictive analytics for RAID management
        </p>
      </div>

      {/* Time Range Selector */}
      <div className="flex gap-2 mb-6">
        {['24h', '7d', '30d', '90d', '1y'].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              timeRange === range
                ? 'bg-primary text-white'
                : 'bg-background-card text-text-secondary hover:bg-background-elevated'
            }`}
          >
            {range === '24h' ? '24 Hours' :
             range === '7d' ? '7 Days' :
             range === '30d' ? '30 Days' :
             range === '90d' ? '90 Days' : '1 Year'}
          </button>
        ))}
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="dark-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-muted text-sm">Total Risk Exposure</span>
            <span className="text-xs text-status-error">↑ 12%</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {analytics.totalRiskExposure.toFixed(0)}
          </div>
          <div className="mt-2 h-1 bg-background-secondary rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-status-warning to-status-error" style={{ width: '75%' }}></div>
          </div>
        </div>

        <div className="dark-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-muted text-sm">Avg Resolution Time</span>
            <span className="text-xs text-status-success">↓ 8%</span>
          </div>
          <div className="text-2xl font-bold text-white">{analytics.averageResolutionTime}</div>
          <div className="mt-2 flex gap-1">
            <div className="flex-1 h-1 bg-status-success rounded-full"></div>
            <div className="flex-1 h-1 bg-status-success rounded-full"></div>
            <div className="flex-1 h-1 bg-status-warning rounded-full"></div>
          </div>
        </div>

        <div className="dark-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-muted text-sm">Critical Items</span>
            <span className="text-xs text-primary">Active</span>
          </div>
          <div className="text-2xl font-bold text-status-error">{analytics.criticalItems}</div>
          <div className="mt-2 text-xs text-text-secondary">
            {analytics.overdueItems} overdue
          </div>
        </div>

        <div className="dark-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-text-muted text-sm">Upcoming Deadlines</span>
          </div>
          <div className="text-2xl font-bold text-status-warning">{analytics.upcomingDeadlines}</div>
          <div className="mt-2 text-xs text-text-secondary">
            Next 7 days
          </div>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Trend Chart */}
        <div className="dark-card">
          <h3 className="text-lg font-semibold text-white mb-4">RAID Trends</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {trendData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex flex-col gap-1">
                  <div 
                    className="w-full bg-status-error rounded-t"
                    style={{ height: `${data.risks * 3}px` }}
                    title={`Risks: ${data.risks}`}
                  ></div>
                  <div 
                    className="w-full bg-status-warning"
                    style={{ height: `${data.issues * 3}px` }}
                    title={`Issues: ${data.issues}`}
                  ></div>
                  <div 
                    className="w-full bg-status-success rounded-b"
                    style={{ height: `${data.resolved * 3}px` }}
                    title={`Resolved: ${data.resolved}`}
                  ></div>
                </div>
                <span className="text-xs text-text-muted">{data.month}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-4 justify-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-status-error rounded"></div>
              <span className="text-xs text-text-secondary">Risks</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-status-warning rounded"></div>
              <span className="text-xs text-text-secondary">Issues</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-status-success rounded"></div>
              <span className="text-xs text-text-secondary">Resolved</span>
            </div>
          </div>
        </div>

        {/* Risk Distribution */}
        <div className="dark-card">
          <h3 className="text-lg font-semibold text-white mb-4">Risk Distribution by Category</h3>
          <div className="space-y-3">
            {Object.entries(riskDistribution).map(([category, percentage]) => (
              <div key={category}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm text-text-secondary">{category}</span>
                  <span className="text-sm text-white font-medium">{percentage}%</span>
                </div>
                <div className="h-2 bg-background-secondary rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full transition-all"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Heat Map */}
      <div className="dark-card mb-6">
        <h3 className="text-lg font-semibold text-white mb-4">Risk Heat Map</h3>
        <div className="grid grid-cols-5 gap-2">
          <div className="text-xs text-text-muted text-center">Impact →</div>
          {['Low', 'Medium', 'High', 'Critical'].map((impact) => (
            <div key={impact} className="text-xs text-text-secondary text-center">{impact}</div>
          ))}
          
          {['Low', 'Medium', 'High', 'Critical'].map((probability, pIndex) => (
            <React.Fragment key={probability}>
              <div className="text-xs text-text-secondary">{probability}</div>
              {['Low', 'Medium', 'High', 'Critical'].map((impact, iIndex) => {
                const riskLevel = (pIndex + 1) * (iIndex + 1);
                const color = riskLevel <= 4 ? 'bg-status-success' :
                            riskLevel <= 9 ? 'bg-status-warning' :
                            riskLevel <= 12 ? 'bg-orange-500' :
                            'bg-status-error';
                const opacity = riskLevel <= 4 ? 'opacity-40' :
                              riskLevel <= 9 ? 'opacity-60' :
                              riskLevel <= 12 ? 'opacity-80' :
                              'opacity-100';
                const count = Math.floor(Math.random() * 10);
                
                return (
                  <div 
                    key={`${pIndex}-${iIndex}`}
                    className={`aspect-square rounded-lg ${color} ${opacity} flex items-center justify-center cursor-pointer hover:scale-105 transition-transform`}
                    title={`${probability} probability, ${impact} impact: ${count} items`}
                  >
                    <span className="text-white font-semibold text-sm">{count > 0 ? count : ''}</span>
                  </div>
                );
              })}
            </React.Fragment>
          ))}
        </div>
        <div className="text-xs text-text-muted mt-2">↑ Probability</div>
      </div>

      {/* Predictive Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="dark-card">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-status-warning/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-status-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" 
                />
              </svg>
            </div>
            <h4 className="text-sm font-semibold text-white">Predicted Risks</h4>
          </div>
          <p className="text-xs text-text-secondary mb-2">Next 30 days</p>
          <div className="text-2xl font-bold text-status-warning">8-12</div>
          <p className="text-xs text-text-muted mt-1">Based on historical patterns</p>
        </div>

        <div className="dark-card">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" 
                />
              </svg>
            </div>
            <h4 className="text-sm font-semibold text-white">Success Rate</h4>
          </div>
          <p className="text-xs text-text-secondary mb-2">Mitigation effectiveness</p>
          <div className="text-2xl font-bold text-status-success">78%</div>
          <p className="text-xs text-text-muted mt-1">Above industry average</p>
        </div>

        <div className="dark-card">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 bg-status-info/20 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-status-info" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" 
                />
              </svg>
            </div>
            <h4 className="text-sm font-semibold text-white">Trend Analysis</h4>
          </div>
          <p className="text-xs text-text-secondary mb-2">Risk velocity</p>
          <div className="text-2xl font-bold text-white">+15%</div>
          <p className="text-xs text-text-muted mt-1">Increasing attention needed</p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;