import { useState } from 'react';
import { SeverityLevel } from '@safestride/shared';
import {
  SEVERITY_BADGE_STYLES,
  SEVERITY_LABELS,
  STATUS_BADGE_STYLES,
  STATUS_LABELS,
  formatReportDateTime,
  type SafetyReport,
} from '../types/safetyReport';

interface ReportListProps {
  reports: SafetyReport[];
  selectedReportId: string | null;
  onSelectReport: (reportId: string) => void;
}

export function ReportList({
  reports,
  selectedReportId,
  onSelectReport,
}: ReportListProps) {
  const [severityFilter, setSeverityFilter] = useState<'ALL' | SeverityLevel>('ALL');

  const filteredReports =
    severityFilter === 'ALL'
      ? reports
      : reports.filter((report) => report.severity === severityFilter);

  return (
    <section
      aria-labelledby="submitted-reports-heading"
      className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/40"
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 id="submitted-reports-heading" className="text-lg font-semibold text-white">
            Submitted Reports
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Showing {filteredReports.length} of {reports.length} reports. Select any report to view full details.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="severity-filter" className="text-xs font-medium text-slate-400">
            Filter:
          </label>
          <select
            id="severity-filter"
            value={severityFilter}
            onChange={(event) =>
              setSeverityFilter(event.target.value as 'ALL' | SeverityLevel)
            }
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 focus:border-emerald-400 focus:outline-none"
          >
            <option value="ALL">All Severities</option>
            {Object.values(SeverityLevel).map((level) => (
              <option key={level} value={level}>
                {SEVERITY_LABELS[level]}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredReports.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/50 p-8 text-center">
          <p className="text-sm font-medium text-slate-300">
            No safety reports match this filter.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try switching the severity filter or submit a new report.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {filteredReports.map((report) => {
            const isSelected = report.id === selectedReportId;

            return (
              <li key={report.id}>
                <article
                  className={`rounded-xl border p-4 transition ${
                    isSelected
                      ? 'border-emerald-500/60 bg-slate-900'
                      : 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-slate-400">
                          {report.id}
                        </span>
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${SEVERITY_BADGE_STYLES[report.severity]}`}
                        >
                          {SEVERITY_LABELS[report.severity]}
                        </span>
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_BADGE_STYLES[report.status]}`}
                        >
                          {STATUS_LABELS[report.status]}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-white">
                        {report.category}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectReport(report.id)}
                      className="cursor-pointer rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-emerald-300 transition hover:border-emerald-500/50 hover:bg-emerald-500/10"
                    >
                      View Details
                    </button>
                  </div>

                  <p className="mt-2 line-clamp-2 text-sm text-slate-300">
                    {report.description}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-400">
                    <span>Location: {report.location}</span>
                    <span>Incident: {formatReportDateTime(report.incidentDateTime)}</span>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
