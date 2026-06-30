export type UserRole = "City Admin" | "Department Manager" | "Field Officer";

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  avatarUrl?: string;
  organization: string;
  phone?: string;
  id?: string;
}

export type IssueStatus = "PENDING" | "ASSIGNED" | "IN_PROGRESS" | "COMPLETED" | "VERIFIED";
export type IssueSeverity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
export type IssuePriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";
export type DepartmentType = "Road" | "Water" | "Electricity" | "Sanitation" | "Traffic";
export type RiskLevel = "LOW" | "MEDIUM" | "HIGH" | "SEVERE";

export interface Reporter {
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
  address: string;
  sector: string;
}

export interface TimelineEvent {
  id: string;
  status: IssueStatus;
  title: string;
  description: string;
  date: string;
  actor: string;
}

export interface AIAnalysis {
  classification: string;
  severity: IssueSeverity;
  priority: IssuePriority;
  department: DepartmentType;
  riskLevel: RiskLevel;
  estimatedResponseTime: string;
  publicImpact: string;
  reasoning: string;
  summary: string;
}

export interface CivicIssue {
  id: string;
  title: string;
  description: string;
  category: string;
  status: IssueStatus;
  severity: IssueSeverity;
  priority: IssuePriority;
  department: DepartmentType;
  riskLevel: RiskLevel;
  estimatedResponseTime: string;
  publicImpact: string;
  reasoning: string;
  summary: string;
  reporter: Reporter;
  location: Coordinates;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  resolvedImageUrl?: string;
  timeline: TimelineEvent[];
  upvotes: number;
  commentsCount: number;
  communityReportsCount: number;
  riskScore: number; // 0 - 100
  assignedOfficer?: string;
}

export interface DepartmentMetrics {
  id: DepartmentType;
  name: string;
  icon: string;
  color: string;
  openIssues: number;
  assignedIssues: number;
  completedIssues: number;
  averageResolutionTime: string; // e.g. "4.2h"
  performanceScore: number; // 0 - 100
}

export interface LiveStat {
  label: string;
  value: number | string;
  change: string;
  type: "positive" | "negative" | "neutral";
}

export interface Hotspot {
  id: string;
  sector: string;
  issueCount: number;
  density: "High" | "Medium" | "Low";
  dominantCategory: string;
  lat: number;
  lng: number;
}

export interface AIRecommendation {
  id: string;
  title: string;
  description: string;
  impact: string;
  confidence: number; // 0 - 100
  category: "Resource Allocation" | "Preventative Maintenance" | "Citizen Safety";
}

export interface CivicNotification {
  id: string;
  title: string;
  body: string;
  type: "critical" | "info" | "assignment" | "status_change";
  timestamp: string;
  read: boolean;
  relatedIssueId?: string;
}
