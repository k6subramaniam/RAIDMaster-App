// Enterprise-grade RAID type definitions

export interface EnterpriseRAIDItem {
  // Core Identification
  id: string;
  type: 'Risk' | 'Assumption' | 'Issue' | 'Dependency' | 'Action' | 'Decision';
  category: string;
  subcategory?: string;
  
  // Basic Information
  title: string;
  description: string;
  businessContext: string;
  strategicAlignment?: string;
  
  // Ownership & Accountability
  owner: string;
  ownerId: string;
  ownerDepartment: string;
  stakeholders: Stakeholder[];
  approvers: Approver[];
  
  // Status & Lifecycle
  status: 'Draft' | 'Open' | 'In Progress' | 'Under Review' | 'Resolved' | 'Closed' | 'Cancelled' | 'On Hold';
  priority: 'Critical' | 'High' | 'Medium-High' | 'Medium-Low' | 'Low';
  urgency: 'Immediate' | '24 Hours' | '48 Hours' | '1 Week' | '2 Weeks' | '1 Month';
  
  // Dates & Timeline
  createdAt: Date;
  updatedAt: Date;
  identifiedDate: Date;
  targetResolutionDate?: Date;
  actualResolutionDate?: Date;
  reviewDate?: Date;
  escalationDeadline?: Date;
  
  // Assessment & Scoring
  assessment: EnterpriseAssessment;
  riskScore: number;
  residualRisk?: number;
  trending: 'Increasing' | 'Stable' | 'Decreasing';
  
  // Impact Analysis
  impactedAreas: ImpactArea[];
  financialImpact?: FinancialImpact;
  scheduleImpact?: ScheduleImpact;
  qualityImpact?: QualityImpact;
  
  // Relationships
  linkedItems: string[];
  parentId?: string;
  childIds: string[];
  dependencies: string[];
  blockedBy: string[];
  blocks: string[];
  
  // Mitigation & Response
  mitigationStrategy?: MitigationStrategy;
  contingencyPlan?: ContingencyPlan;
  actionItems: ActionItem[];
  decisionLog: Decision[];
  
  // Governance & Compliance
  governanceLevel: 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
  complianceRequirements: ComplianceRequirement[];
  auditTrail: AuditEntry[];
  approvalStatus: ApprovalStatus;
  
  // Communication
  communicationPlan?: CommunicationPlan;
  notifications: Notification[];
  escalations: Escalation[];
  
  // Analytics & Metrics
  metrics: RAIDMetrics;
  historicalData: HistoricalDataPoint[];
  predictions?: RiskPrediction;
  
  // Documentation
  attachments: Attachment[];
  references: Reference[];
  lessons: LessonLearned[];
  
  // AI/ML Features
  aiSuggestions?: AISuggestion[];
  sentimentScore?: number;
  confidenceLevel?: number;
  autoClassification?: Classification;
}

export interface EnterpriseAssessment {
  // Probability Assessment
  probability: number; // 1-10
  probabilityRationale: string;
  probabilityConfidence: 'High' | 'Medium' | 'Low';
  
  // Multi-dimensional Impact Assessment
  impacts: {
    budget: ImpactScore;
    schedule: ImpactScore;
    scope: ImpactScore;
    quality: ImpactScore;
    benefits: ImpactScore;
    customerExperience: ImpactScore;
    regulatory: ImpactScore;
    reputation: ImpactScore;
    safety: ImpactScore;
    technical: ImpactScore;
    operational: ImpactScore;
    strategic: ImpactScore;
  };
  
  // Calculated Scores
  averageSeverity: number;
  weightedSeverity: number;
  raidLevel: number; // probability × severity
  adjustedRaidLevel: number; // with weightings
  
  // Velocity & Trends
  velocityOfChange: 'Rapid' | 'Moderate' | 'Slow' | 'Static';
  trendDirection: 'Worsening' | 'Stable' | 'Improving';
  timeToImpact: string; // e.g., "2 weeks"
  
  // External Factors
  marketConditions?: string;
  regulatoryChanges?: string;
  competitiveLandscape?: string;
}

export interface ImpactScore {
  score: number; // 1-10
  description: string;
  quantifiedImpact?: string;
  affectedKPIs: string[];
}

export interface Stakeholder {
  id: string;
  name: string;
  role: string;
  department: string;
  interestLevel: 'High' | 'Medium' | 'Low';
  influenceLevel: 'High' | 'Medium' | 'Low';
  communicationPreference: 'Email' | 'Slack' | 'Teams' | 'Phone' | 'Meeting';
  notificationSettings: NotificationSettings;
}

export interface MitigationStrategy {
  approach: 'Avoid' | 'Transfer' | 'Mitigate' | 'Accept';
  description: string;
  actions: MitigationAction[];
  cost: number;
  effectiveness: number; // percentage
  timeline: string;
  owner: string;
  status: 'Planned' | 'In Progress' | 'Implemented' | 'Verified';
  successCriteria: string[];
  fallbackOptions: string[];
}

export interface ActionItem {
  id: string;
  action: string;
  owner: string;
  dueDate: Date;
  status: 'Not Started' | 'In Progress' | 'Completed' | 'Blocked';
  priority: 'High' | 'Medium' | 'Low';
  dependencies: string[];
  completionCriteria: string;
  progress: number; // percentage
  blockers?: string[];
  notes?: string;
}

export interface RAIDMetrics {
  // Time Metrics
  timeToIdentification: number; // hours
  timeToResolution?: number; // hours
  ageInDays: number;
  overdueBy?: number; // days
  
  // Efficiency Metrics
  touchpoints: number; // number of updates
  escalations: number;
  reopenCount: number;
  
  // Quality Metrics
  completenessScore: number; // percentage
  accuracyScore: number; // percentage
  
  // Business Metrics
  costImpact?: number;
  revenueImpact?: number;
  customerSatisfactionImpact?: number;
  
  // Performance Indicators
  slaStatus: 'Met' | 'At Risk' | 'Breached';
  responseTimeTarget: number; // hours
  actualResponseTime?: number; // hours
}

export interface CommunicationPlan {
  strategy: string;
  keyMessages: string[];
  audiences: CommunicationAudience[];
  channels: CommunicationChannel[];
  frequency: 'Daily' | 'Weekly' | 'Biweekly' | 'Monthly' | 'As Needed';
  owner: string;
  templates: CommunicationTemplate[];
}

export interface Escalation {
  id: string;
  level: number;
  triggeredAt: Date;
  reason: string;
  escalatedTo: string;
  escalatedBy: string;
  status: 'Active' | 'Acknowledged' | 'Resolved';
  response?: string;
  resolution?: string;
  slaBreached: boolean;
}

export interface RiskPrediction {
  predictedProbability: number;
  confidenceInterval: [number, number];
  predictedImpact: number;
  timeHorizon: string;
  factors: PredictionFactor[];
  modelUsed: string;
  accuracy: number;
  lastUpdated: Date;
}

export interface AISuggestion {
  id: string;
  type: 'Priority' | 'Owner' | 'Mitigation' | 'Classification' | 'Action';
  suggestion: string;
  reasoning: string;
  confidence: number; // percentage
  accepted: boolean;
  appliedAt?: Date;
  appliedBy?: string;
}

// Workflow & Automation Types
export interface WorkflowRule {
  id: string;
  name: string;
  trigger: WorkflowTrigger;
  conditions: WorkflowCondition[];
  actions: WorkflowAction[];
  enabled: boolean;
  lastTriggered?: Date;
  executionCount: number;
}

export interface WorkflowTrigger {
  type: 'StatusChange' | 'TimeBasd' | 'ThresholdBreach' | 'Manual';
  configuration: Record<string, any>;
}

export interface WorkflowAction {
  type: 'Notify' | 'Escalate' | 'UpdateField' | 'CreateTask' | 'RunScript';
  configuration: Record<string, any>;
  order: number;
}

// Integration Types
export interface Integration {
  id: string;
  name: string;
  type: 'Jira' | 'ServiceNow' | 'Teams' | 'Slack' | 'Email' | 'API';
  status: 'Connected' | 'Disconnected' | 'Error';
  configuration: IntegrationConfig;
  lastSync?: Date;
  syncFrequency?: string;
  mappings: FieldMapping[];
}

export interface FieldMapping {
  sourceField: string;
  targetField: string;
  transformation?: string;
  bidirectional: boolean;
}

// Dashboard & Analytics Types
export interface DashboardWidget {
  id: string;
  type: 'Chart' | 'Table' | 'Metric' | 'Heatmap' | 'Timeline' | 'List';
  title: string;
  configuration: WidgetConfig;
  position: { x: number; y: number; w: number; h: number };
  refreshInterval?: number; // seconds
  filters: DashboardFilter[];
}

export interface AnalyticsQuery {
  metrics: string[];
  dimensions: string[];
  filters: QueryFilter[];
  timeRange: TimeRange;
  aggregation: 'Sum' | 'Average' | 'Count' | 'Min' | 'Max';
  groupBy?: string[];
  orderBy?: OrderBy[];
}

// Additional Supporting Types
export interface Approver {
  id: string;
  name: string;
  role: string;
  approvalLevel: number;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Delegated';
  comments?: string;
  approvedAt?: Date;
  delegatedTo?: string;
}

export interface ImpactArea {
  area: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  description: string;
  affectedComponents: string[];
  recoveryTime?: string;
}

export interface FinancialImpact {
  estimatedCost: number;
  actualCost?: number;
  budgetVariance?: number;
  costType: 'Direct' | 'Indirect' | 'Opportunity';
  currency: string;
  approvedBudget?: number;
}

export interface ScheduleImpact {
  delayInDays: number;
  criticalPath: boolean;
  affectedMilestones: string[];
  recoveryPlan?: string;
  bufferConsumption: number; // percentage
}

export interface ComplianceRequirement {
  standard: string;
  requirement: string;
  status: 'Compliant' | 'Non-Compliant' | 'Partial' | 'Not Applicable';
  evidence?: string;
  auditDate?: Date;
  certificationExpiry?: Date;
}

export interface AuditEntry {
  id: string;
  timestamp: Date;
  user: string;
  action: string;
  fieldChanged?: string;
  oldValue?: any;
  newValue?: any;
  reason?: string;
  ipAddress?: string;
  userAgent?: string;
}