import { ReportStatus, SeverityLevel } from '@safestride/shared';
import type { SafetyReport } from '../types/safetyReport';

export const MOCK_SAFETY_REPORTS: SafetyReport[] = [
  {
    id: 'SR-1042',
    category: 'Poor Lighting',
    description:
      'Three consecutive streetlamps along the north pedestrian walkway are out, leaving the pathway near the transit stop very dark after 6:30 PM.',
    location: 'Oak Avenue & 4th Street Pedestrian Path',
    incidentDateTime: '2026-11-28T19:15',
    severity: SeverityLevel.HIGH,
    status: ReportStatus.VERIFIED,
    createdAt: '2026-11-28T19:22:00Z',
  },
  {
    id: 'SR-1041',
    category: 'Traffic / Crossing Hazard',
    description:
      'Crosswalk pedestrian signal button on the east corner is unresponsive, forcing walkers to wait multiple cycles or cross without a walk indicator.',
    location: 'Main Street & Pine Boulevard Intersection',
    incidentDateTime: '2026-11-27T08:40',
    severity: SeverityLevel.CRITICAL,
    status: ReportStatus.UNDER_VERIFICATION,
    createdAt: '2026-11-27T08:50:00Z',
  },
  {
    id: 'SR-1040',
    category: 'Unsafe Infrastructure',
    description:
      'Raised concrete slab and broken curb ramp create a tripping hazard for joggers, strollers, and wheelchair users.',
    location: 'Riverside Park West Entrance',
    incidentDateTime: '2026-11-25T16:10',
    severity: SeverityLevel.MEDIUM,
    status: ReportStatus.SUBMITTED,
    createdAt: '2026-11-25T16:30:00Z',
  },
  {
    id: 'SR-1039',
    category: 'Theft / Vandalism',
    description:
      'Emergency call box panel near the bike racks had its glass cover cracked; light above it is still working.',
    location: 'Central Station East Bike Shelter',
    incidentDateTime: '2026-11-23T21:05',
    severity: SeverityLevel.LOW,
    status: ReportStatus.RESOLVED,
    createdAt: '2026-11-23T21:20:00Z',
  },
];
