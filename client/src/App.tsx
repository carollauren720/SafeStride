import { useEffect, useState } from 'react';
import {
  type ApiHealthResponse,
  ReportStatus,
  SeverityLevel,
  UserRole,
} from '@safestride/shared';

function App() {
  const [health, setHealth] = useState<ApiHealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }
        return res.json() as Promise<ApiHealthResponse>;
      })
      .then((data) => setHealth(data))
      .catch(() => setError('Backend server not reachable yet'));
  }, []);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-6 px-6 py-12">
      <header className="space-y-2">
        <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-400 ring-1 ring-emerald-500/30">
          Milestone 1 — Shared Foundation
        </span>
        <h1 className="text-3xl font-bold tracking-tight text-white">
          SafeStride Web
        </h1>
        <p className="text-slate-300">
          Community Safety Intelligence and Route Simulation Platform
        </p>
      </header>

      <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Backend Health Check
        </h2>
        {health ? (
          <p className="text-sm text-emerald-400">
            Connected to <code className="font-mono">{health.service}</code> ({health.status})
          </p>
        ) : (
          <p className="text-sm text-amber-400">
            {error ?? 'Checking backend...'}
          </p>
        )}
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-900/70 p-5">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Shared Types Loaded (@safestride/shared)
        </h2>
        <div className="grid gap-4 text-xs sm:grid-cols-3">
          <div>
            <p className="mb-1 font-semibold text-slate-200">UserRole</p>
            <ul className="space-y-1 text-slate-400">
              {Object.values(UserRole).map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 font-semibold text-slate-200">ReportStatus</p>
            <ul className="space-y-1 text-slate-400">
              {Object.values(ReportStatus).map((status) => (
                <li key={status}>{status}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 font-semibold text-slate-200">SeverityLevel</p>
            <ul className="space-y-1 text-slate-400">
              {Object.values(SeverityLevel).map((level) => (
                <li key={level}>{level}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
