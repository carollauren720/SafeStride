import { ReportStatus, SeverityLevel } from '@safestride/shared';

export const INCIDENT_CATEGORIES = [
  'Poor Lighting',
  'Unsafe Infrastructure',
  'Harassment / Suspicious Activity',
  'Traffic / Crossing Hazard',
  'Theft / Vandalism',
  'Other',
] as const;

export type IncidentCategory = (typeof INCIDENT_CATEGORIES)[number];

export interface SafetyReport {
  id: string;
  category: IncidentCategory;
  description: string;
  location: string;
  incidentDateTime: string;
  severity: SeverityLevel;
  status: ReportStatus;
  createdAt: string;
}

export interface NewSafetyReportInput {
  category: IncidentCategory;
  description: string;
  location: string;
  incidentDateTime: string;
  severity: SeverityLevel;
}

export const SEVERITY_LABELS: Record<SeverityLevel, string> = {
  [SeverityLevel.LOW]: 'Low',
  [SeverityLevel.MEDIUM]: 'Medium',
  [SeverityLevel.HIGH]: 'High',
  [SeverityLevel.CRITICAL]: 'Critical',
};

export const SEVERITY_BADGE_STYLES: Record<SeverityLevel, string> = {
  [SeverityLevel.LOW]: 'bg-sky-500/10 text-sky-300 ring-1 ring-sky-500/30',
  [SeverityLevel.MEDIUM]: 'bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/30',
  [SeverityLevel.HIGH]: 'bg-orange-500/10 text-orange-300 ring-1 ring-orange-500/30',
  [SeverityLevel.CRITICAL]: 'bg-rose-500/10 text-rose-300 ring-1 ring-rose-500/30',
};

export const STATUS_LABELS: Record<ReportStatus, string> = {
  [ReportStatus.SUBMITTED]: 'Submitted',
  [ReportStatus.UNDER_VERIFICATION]: 'Under Verification',
  [ReportStatus.VERIFIED]: 'Verified',
  [ReportStatus.UNVERIFIED]: 'Unverified',
  [ReportStatus.REJECTED]: 'Rejected',
  [ReportStatus.RESOLVED]: 'Resolved',
};

export const STATUS_BADGE_STYLES: Record<ReportStatus, string> = {
  [ReportStatus.SUBMITTED]: 'bg-indigo-500/10 text-indigo-300 ring-1 ring-indigo-500/30',
  [ReportStatus.UNDER_VERIFICATION]: 'bg-amber-500/10 text-amber-300 ring-1 ring-amber-500/30',
  [ReportStatus.VERIFIED]: 'bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-500/30',
  [ReportStatus.UNVERIFIED]: 'bg-slate-500/10 text-slate-300 ring-1 ring-slate-500/30',
  [ReportStatus.REJECTED]: 'bg-rose-500/10 text-rose-300 ring-1 ring-rose-500/30',
  [ReportStatus.RESOLVED]: 'bg-teal-500/10 text-teal-300 ring-1 ring-teal-500/30',
};

export function formatReportDateTime(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return value;
  }

  return parsed.toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}
