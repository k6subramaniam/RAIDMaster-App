import React from 'react';

const GovernanceGuide: React.FC = () => {
  const governanceLevels = [
    {
      level: 'Low',
      raidRange: 'RAID Level 1-4',
      color: '#22c55e',
      authority: 'Workstream Lead',
      timeline: '2 Business Days',
      escalation: 'Project Manager Lead',
      communication: 'Regular Weekly Updates/Email',
      details: 'Standard workflow approvals'
    },
    {
      level: 'Medium-Low',
      raidRange: 'RAID Level 5-8',
      color: '#fbbf24',
      authority: 'Program Executive Lead',
      timeline: '1 Business Day',
      escalation: 'Program Executive Lead',
      communication: 'Weekly reports to Program Executive',
      details: 'Requires elevated review'
    },
    {
      level: 'Medium-High',
      raidRange: 'RAID Level 10-14',
      color: '#fb923c',
      authority: 'Program Executive Lead',
      timeline: '24 Hours Max',
      escalation: 'Program Sponsor + Steering Committee',
      communication: 'Immediate notification to Program Executive and special stakeholders',
      details: 'Urgent attention required'
    },
    {
      level: 'High',
      raidRange: 'RAID Level 15-20',
      color: '#ef4444',
      authority: 'Program Executive',
      timeline: '12 Hours Max',
      escalation: 'Program Sponsor + Steering Committee',
      communication: 'Immediate escalation to Program Executive and special stakeholders',
      details: 'Critical priority handling'
    },
    {
      level: 'Critical',
      raidRange: 'RAID Level 20-25',
      color: '#9333ea',
      authority: 'Program Sponsor + Steering Committee',
      timeline: '4 Hours Max',
      escalation: 'Executive Governance Board',
      communication: 'Immediate escalation to Steering Committee plus Executive notification',
      details: 'Maximum priority response'
    }
  ];

  return (
    <div className="animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-white mb-2">Program Governance</h1>
        <p className="text-text-secondary">
          Official RAID standards, escalation paths, and Committee Information for the Future State Modernization program.
        </p>
      </div>

      {/* RAID Code Guide */}
      <div className="dark-card mb-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded font-semibold">
            RAID Guide
          </span>
          <span className="text-text-muted text-sm">Escalation Path - SharePoint</span>
        </div>
      </div>

      {/* Governance Levels */}
      <div className="space-y-6">
        {governanceLevels.map((gov) => (
          <div key={gov.level} className="governance-level">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold" style={{ color: gov.color }}>
                {gov.level}
              </h3>
              <span className="text-sm text-text-muted">{gov.raidRange}</span>
            </div>

            <div className="space-y-3">
              <div className="governance-item">
                <span className="governance-label">Decisive Authority</span>
                <span className="governance-value">{gov.authority}</span>
              </div>

              <div className="governance-item">
                <span className="governance-label">Response Timeline</span>
                <span className="governance-value">{gov.timeline}</span>
              </div>

              <div className="governance-item">
                <span className="governance-label">Escalation Path</span>
                <span className="governance-value">{gov.escalation}</span>
              </div>

              <div className="governance-item">
                <span className="governance-label">Communication</span>
                <span className="governance-value text-sm">{gov.communication}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Additional Information */}
      <div className="dark-card mt-8">
        <h3 className="text-lg font-semibold text-white mb-4">Governance Notes</h3>
        <ul className="space-y-2 text-text-secondary text-sm">
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>All RAID items must be reviewed within the specified response timeline</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Escalation should occur automatically if response timeline is exceeded</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>Critical items require immediate notification via phone and email</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-primary mt-1">•</span>
            <span>All decisions must be documented in the RAID log with rationale</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default GovernanceGuide;