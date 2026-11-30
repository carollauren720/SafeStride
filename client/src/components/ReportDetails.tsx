import {
  SEVERITY_BADGE_STYLES,
  SEVERITY_LABELS,
  STATUS_BADGE_STYLES,
  STATUS_LABELS,
  formatReportDateTime,
  type SafetyReport,
} from '../types/safetyReport';

interface ReportDetailsProps {
  report: SafetyReport;
  onBack: () => void;
}

export function ReportDetails({ report, onBack }: ReportDetailsProps) {
  return (
    <section
      aria-labelledby="report-details-heading"
      className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/40"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800"
        >
          &larr; Back to Reports
        </button>

        <span className="font-mono text-xs text-slate-400">Report ID: {report.id}</span>
      </div>

      <div className="space-y-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${SEVERITY_BADGE_STYLES[report.severity]}`}
            >
              Severity: {SEVERITY_LABELS[report.severity]}
            </span>
            <span
              className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${STATUS_BADGE_STYLES[report.status]}`}
            >
              Status: {STATUS_LABELS[report.status]}
            </span>
          </div>

          <h2 id="report-details-heading" className="text-2xl font-bold text-white">
            {report.category}
          </h2>
        </div>

        <dl className="grid gap-4 rounded-xl border border-slate-800 bg-slate-950/60 p-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Location
            </dt>
            <dd className="mt-1 text-sm text-slate-100">{report.location}</dd>
          </div>

          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Incident Date &amp; Time
            </dt>
            <dd className="mt-1 text-sm text-slate-100">
              {formatReportDateTime(report.incidentDateTime)}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Submitted At
            </dt>
            <dd className="mt-1 text-sm text-slate-300">
              {formatReportDateTime(report.createdAt)}
            </dd>
          </div>

          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Record Mode
            </dt>
            <dd className="mt-1 text-sm text-slate-300">
              Preview (Mock Data — Read-Only View)
            </dd>
          </div>
        </dl>

        <div>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Incident Description
          </h3>
          <p className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 text-sm leading-relaxed text-slate-200">
            {report.description}
          </p>
        </div>
      </div>
    </section>
  );
}
