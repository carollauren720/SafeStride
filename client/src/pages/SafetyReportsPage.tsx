import { useState } from 'react';
import { ReportStatus, SeverityLevel } from '@safestride/shared';
import { ReportDetails } from '../components/ReportDetails';
import { ReportForm } from '../components/ReportForm';
import { ReportList } from '../components/ReportList';
import { MOCK_SAFETY_REPORTS } from '../data/mockSafetyReports';
import type { NewSafetyReportInput, SafetyReport } from '../types/safetyReport';

function createReportId(existingReports: SafetyReport[]): string {
  const numericIds = existingReports
    .map((report) => Number.parseInt(report.id.replace('SR-', ''), 10))
    .filter((id) => !Number.isNaN(id));
  const nextNumber = numericIds.length > 0 ? Math.max(...numericIds) + 1 : 1001;
  return `SR-${nextNumber}`;
}

export function SafetyReportsPage() {
  const [reports, setReports] = useState<SafetyReport[]>(MOCK_SAFETY_REPORTS);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  const selectedReport =
    reports.find((report) => report.id === selectedReportId) ?? null;

  const urgentCount = reports.filter(
    (report) =>
      report.severity === SeverityLevel.HIGH ||
      report.severity === SeverityLevel.CRITICAL,
  ).length;

  const handleCreateReport = (input: NewSafetyReportInput) => {
    const newReport: SafetyReport = {
      id: createReportId(reports),
      ...input,
      status: ReportStatus.SUBMITTED,
      createdAt: new Date().toISOString(),
    };

    setReports((previousReports) => [newReport, ...previousReports]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-800 bg-slate-900/50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-400 ring-1 ring-emerald-500/30">
            Safety Reports Module (Create &amp; Read)
          </span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Community Safety Reports
          </h1>
          <p className="mt-1 text-sm text-slate-300">
            Report street hazards, inspect submitted incidents, and review report details.
          </p>
        </div>

        <div className="flex gap-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-center">
            <p className="text-lg font-bold text-white">{reports.length}</p>
            <p className="text-xs text-slate-400">Total Reports</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-2.5 text-center">
            <p className="text-lg font-bold text-orange-300">{urgentCount}</p>
            <p className="text-xs text-slate-400">High / Critical</p>
          </div>
        </div>
      </div>

      {selectedReport ? (
        <ReportDetails
          report={selectedReport}
          onBack={() => setSelectedReportId(null)}
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <ReportForm onSubmitReport={handleCreateReport} />
          </div>
          <div className="lg:col-span-7">
            <ReportList
              reports={reports}
              selectedReportId={selectedReportId}
              onSelectReport={setSelectedReportId}
            />
          </div>
        </div>
      )}
    </div>
  );
}
