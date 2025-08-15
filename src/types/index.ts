export type RAIDType = 'Risk' | 'Action' | 'Issue' | 'Decision';
export type RAIDStatus = 'Open' | 'In Progress' | 'Closed' | 'On Hold';
export type ResponseType = 'Avoid' | 'Mitigate' | 'Transfer' | 'Accept' | 'Escalate' | 'Execute' | 'Monitor';
export type Priority = 'Low' | 'Medium-Low' | 'Medium-High' | 'High' | 'Critical';

export interface ImpactCategories {
  budget: number;
  schedule: number;
  benefits: number;
  scope: number;
  customerExperience: number;
  systems: number;
  regulatory: number;
  brand: number;
  healthSafety: number;
}

export interface Assessment {
  probability: number;
  severity: ImpactCategories;
  averageSeverity: number;
  raidLevel: number;
  priority: Priority;
}

export interface RAIDItem {
  id: string;
  title: string;
  description: string;
  type: RAIDType;
  owner: string;
  workstream: string;
  dateIdentified: Date;
  dateModified: Date;
  status: RAIDStatus;
  responseType: ResponseType;
  assessment: Assessment;
  governance: GovernanceGuidance;
  history: AuditLog[];
}

export interface GovernanceGuidance {
  decisionAuthority: string;
  responseTimeline: string;
  escalationPath: string;
  communication: string[];
}

export interface AuditLog {
  id: string;
  timestamp: Date;
  user: string;
  action: string;
}
