import { useState, type FormEvent } from 'react';
import { SeverityLevel } from '@safestride/shared';
import {
  INCIDENT_CATEGORIES,
  SEVERITY_LABELS,
  type IncidentCategory,
  type NewSafetyReportInput,
} from '../types/safetyReport';

interface ReportFormProps {
  onSubmitReport: (input: NewSafetyReportInput) => void;
}

function getCurrentLocalDateTime(): string {
  const now = new Date();
  const offsetMinutes = now.getTimezoneOffset();
  const localDate = new Date(now.getTime() - offsetMinutes * 60_000);
  return localDate.toISOString().slice(0, 16);
}

export function ReportForm({ onSubmitReport }: ReportFormProps) {
  const [category, setCategory] = useState<IncidentCategory>(INCIDENT_CATEGORIES[0]);
  const [severity, setSeverity] = useState<SeverityLevel>(SeverityLevel.MEDIUM);
  const [location, setLocation] = useState('');
  const [incidentDateTime, setIncidentDateTime] = useState(getCurrentLocalDateTime);
  const [description, setDescription] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedLocation = location.trim();
    const trimmedDescription = description.trim();

    if (!trimmedLocation) {
      setErrorMessage('Please enter the incident location.');
      return;
    }

    if (!incidentDateTime) {
      setErrorMessage('Please select the date and time of the incident.');
      return;
    }

    if (trimmedDescription.length < 10) {
      setErrorMessage('Please provide a description of at least 10 characters.');
      return;
    }

    setErrorMessage(null);
    onSubmitReport({
      category,
      severity,
      location: trimmedLocation,
      incidentDateTime,
      description: trimmedDescription,
    });

    setLocation('');
    setDescription('');
    setSeverity(SeverityLevel.MEDIUM);
    setIncidentDateTime(getCurrentLocalDateTime());
    setSubmittedNotice(true);
  };

  return (
    <section
      aria-labelledby="submit-report-heading"
      className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg shadow-slate-950/40"
    >
      <div className="mb-5">
        <h2 id="submit-report-heading" className="text-lg font-semibold text-white">
          Submit a Safety Report
        </h2>
        <p className="mt-1 text-sm text-slate-400">
          Share a street hazard or safety incident to help keep community routes informed.
        </p>
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300"
        >
          {errorMessage}
        </div>
      )}

      {submittedNotice && (
        <div
          role="status"
          className="mb-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
        >
          Safety report added to the list below (stored temporarily in local state).
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="report-category"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Incident Category
            </label>
            <select
              id="report-category"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value as IncidentCategory);
                setSubmittedNotice(false);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
            >
              {INCIDENT_CATEGORIES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="report-severity"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Severity
            </label>
            <select
              id="report-severity"
              value={severity}
              onChange={(event) => {
                setSeverity(event.target.value as SeverityLevel);
                setSubmittedNotice(false);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
            >
              {Object.values(SeverityLevel).map((level) => (
                <option key={level} value={level}>
                  {SEVERITY_LABELS[level]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="report-location"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Location
            </label>
            <input
              id="report-location"
              type="text"
              placeholder="e.g. Oak Ave & 4th St Crosswalk"
              value={location}
              onChange={(event) => {
                setLocation(event.target.value);
                setSubmittedNotice(false);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
            />
          </div>

          <div>
            <label
              htmlFor="report-datetime"
              className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
            >
              Date &amp; Time
            </label>
            <input
              id="report-datetime"
              type="datetime-local"
              value={incidentDateTime}
              onChange={(event) => {
                setIncidentDateTime(event.target.value);
                setSubmittedNotice(false);
              }}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="report-description"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-300"
          >
            Description
          </label>
          <textarea
            id="report-description"
            rows={4}
            placeholder="Describe what happened, exact landmarks, and anything passersby should watch out for..."
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              setSubmittedNotice(false);
            }}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
          />
        </div>

        <div className="flex items-center justify-end pt-1">
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/50"
          >
            Submit Safety Report
          </button>
        </div>
      </form>
    </section>
  );
}
