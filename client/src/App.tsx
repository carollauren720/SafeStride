import { useEffect, useState } from 'react';
import {
  type ApiHealthResponse,
  ReportStatus,
  SeverityLevel,
  UserRole,
} from '@safestride/shared';
import { SafetyReportsPage } from './pages/SafetyReportsPage';

type ActiveTab = 'reports' | 'status';

function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('reports');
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
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-sm font-bold text-emerald-400 ring-1 ring-emerald-500/30">
              SS
            </div>
            <div>
              <p className="text-base font-bold tracking-tight text-white">
                SafeStride
              </p>
              <p className="text-xs text-slate-400">
                Community Safety Intelligence
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <nav aria-label="Primary navigation" className="flex rounded-xl border border-slate-800 bg-slate-950 p-1">
              <button
                type="button"
                onClick={() => setActiveTab('reports')}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeTab === 'reports'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Safety Reports
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('status')}
                className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  activeTab === 'status'
                    ? 'bg-emerald-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                System Status
              </button>
            </nav>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ${
                health
                  ? 'bg-emerald-500/10 text-emerald-300 ring-emerald-500/30'
                  : 'bg-amber-500/10 text-amber-300 ring-amber-500/30'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  health ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
              />
              {health ? `API: ${health.status}` : 'API: offline'}
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        {activeTab === 'reports' ? (
          <SafetyReportsPage />
        ) : (
          <div className="mx-auto flex max-w-3xl flex-col gap-6">
            <section className="space-y-2">
              <span className="inline-block rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-400 ring-1 ring-emerald-500/30">
                Milestone 1 — Shared Foundation
              </span>
              <h1 className="text-3xl font-bold tracking-tight text-white">
                SafeStride Web
              </h1>
              <p className="text-slate-300">
                Community Safety Intelligence and Route Simulation Platform
              </p>
            </section>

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
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
