import { createContext, useContext, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Battery, CheckCircle2, Signal, SignalZero, TriangleAlert, Wrench } from 'lucide-react';

export interface Issue {
  id: number;
  title: string;
  kind: 'Usability' | 'Accessibility' | 'Privacy and ethics' | 'Connectivity' | 'Safety';
  ref: string; // heuristic or requirement reference
  problem: string;
  tryIt: string;
  fix: string;
  screen?: string;
}

export interface Improvement {
  title: string;
  text: string;
}

/* ---------- issue highlighting ---------- */

interface HighlightState {
  active: number | null;
  all: boolean;
}
export const HighlightContext = createContext<HighlightState>({ active: null, all: false });

/** Wrap any part of the phone UI that shows an issue. It is outlined when that issue is selected. */
export function Mark({ id, children, className = '' }: { id: number; children: ReactNode; className?: string }) {
  const { active, all } = useContext(HighlightContext);
  const on = all || active === id;
  return (
    <div className={`relative ${on ? 'issue-mark' : ''} ${className}`}>
      {children}
      {on && (
        <span className="pointer-events-none absolute -left-2 -top-2 z-40 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold text-white shadow">
          {id}
        </span>
      )}
    </div>
  );
}

/* ---------- page chrome ---------- */

const STEPS = [
  { href: '/', label: 'Design journey' },
  { href: '/prototype-1/', label: 'Prototype 1 · Map-First' },
  { href: '/prototype-2/', label: 'Prototype 2 · Feed-First' },
  { href: '/prototype-3/', label: 'Prototype 3 · Hybrid (final)' },
];

export function TopNav({ current }: { current: string }) {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <nav className="container-page flex h-16 items-center gap-6 overflow-x-auto no-scrollbar" aria-label="Prototypes">
        <a href="/" className="shrink-0 font-display text-lg font-bold text-navy-900">
          FixMyHood <span className="text-accent-600">prototypes</span>
        </a>
        <ul className="flex items-center gap-1">
          {STEPS.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                aria-current={current === s.href ? 'page' : undefined}
                className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  current === s.href ? 'bg-accent-700 text-white' : 'text-slate-700 hover:bg-accent-100 hover:text-accent-800'
                }`}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export function PageHeader({
  step,
  title,
  summary,
  verdict,
  prev,
  next,
}: {
  step: string;
  title: string;
  summary: string;
  verdict: { tone: 'rejected' | 'selected'; text: string };
  prev?: { href: string; label: string };
  next?: { href: string; label: string };
}) {
  return (
    <section className="bg-navy-900">
      <div className="container-page py-10">
        <p className="eyebrow text-accent-300">{step}</p>
        <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-3xl text-slate-300">{summary}</p>
        <p
          className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
            verdict.tone === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-emerald-100 text-emerald-800'
          }`}
        >
          {verdict.tone === 'rejected' ? <TriangleAlert className="h-4 w-4" aria-hidden /> : <CheckCircle2 className="h-4 w-4" aria-hidden />}
          {verdict.text}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          {prev && (
            <a href={prev.href} className="inline-flex items-center gap-2 rounded-full border border-white/40 px-4 py-2 text-sm font-semibold text-white hover:bg-white/15">
              <ArrowLeft className="h-4 w-4" aria-hidden /> {prev.label}
            </a>
          )}
          {next && (
            <a href={next.href} className="inline-flex items-center gap-2 rounded-full bg-accent-600 px-4 py-2 text-sm font-semibold text-white hover:bg-accent-800">
              {next.label} <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- phone ---------- */

export function Phone({ children, online = true, time = '10:00', overlay }: { children: ReactNode; online?: boolean; time?: string; overlay?: ReactNode }) {
  return (
    <div className="relative mx-auto w-[360px] max-w-full rounded-[2.75rem] bg-navy-950 p-3 shadow-lift ring-1 ring-black/40">
      <div className="relative flex h-[720px] flex-col overflow-hidden rounded-[2.2rem] bg-white text-[14px] text-slate-800">
        <div className="flex h-8 shrink-0 items-center justify-between bg-navy-900 px-6 text-[11px] font-semibold text-white">
          <span>{time}</span>
          <span className="absolute left-1/2 top-1.5 h-5 w-24 -translate-x-1/2 rounded-full bg-navy-950" aria-hidden />
          <span className="flex items-center gap-1.5">
            {online ? <Signal className="h-3.5 w-3.5" aria-label="Online" /> : <SignalZero className="h-3.5 w-3.5 text-red-300" aria-label="No connection" />}
            <Battery className="h-4 w-4" aria-hidden />
          </span>
        </div>
        {children}
        {overlay}
      </div>
    </div>
  );
}

/* ---------- issues panel ---------- */

const kindStyle: Record<Issue['kind'], string> = {
  Usability: 'bg-accent-100 text-accent-900',
  Accessibility: 'bg-violet-100 text-violet-900',
  'Privacy and ethics': 'bg-amber-100 text-amber-900',
  Connectivity: 'bg-sky-100 text-sky-900',
  Safety: 'bg-red-100 text-red-800',
};

export function IssuesPanel({
  issues,
  active,
  all,
  onSelect,
  onToggleAll,
  title = 'Issues found in this prototype',
}: {
  issues: Issue[];
  active: number | null;
  all: boolean;
  onSelect: (i: Issue) => void;
  onToggleAll: () => void;
  title?: string;
}) {
  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-mist px-5 py-4">
        <div>
          <h2 className="text-lg font-bold">{title}</h2>
          <p className="text-sm text-slate-600">Select an issue to see it on the phone, outlined in red.</p>
        </div>
        <button
          type="button"
          aria-pressed={all}
          onClick={onToggleAll}
          className={`rounded-full px-4 py-2 text-sm font-semibold transition ${all ? 'bg-red-600 text-white' : 'border border-red-300 text-red-700 hover:bg-red-50'}`}
        >
          {all ? 'Hide all issues' : 'Highlight all issues'}
        </button>
      </div>
      <ol className="divide-y divide-slate-100">
        {issues.map((i) => {
          const on = active === i.id;
          return (
            <li key={i.id}>
              <button
                type="button"
                aria-expanded={on}
                onClick={() => onSelect(i)}
                className={`flex w-full gap-4 px-5 py-4 text-left transition ${on ? 'bg-red-50' : 'hover:bg-accent-50'}`}
              >
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${on ? 'bg-red-600 text-white' : 'bg-navy-900 text-white'}`}>
                  {i.id}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-navy-900">{i.title}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${kindStyle[i.kind]}`}>{i.kind}</span>
                    <span className="text-[11px] font-semibold text-slate-600">{i.ref}</span>
                  </span>
                  <span className="mt-1 block text-sm text-slate-700">{i.problem}</span>
                  {on && (
                    <span className="mt-3 block space-y-2 text-sm">
                      <span className="block rounded-lg bg-white p-3 text-slate-800 ring-1 ring-slate-200">
                        <strong className="text-navy-900">Try it: </strong>
                        {i.tryIt}
                      </span>
                      <span className="flex gap-2 rounded-lg bg-emerald-50 p-3 text-emerald-900">
                        <Wrench className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                        <span>
                          <strong>Fixed in Prototype 3: </strong>
                          {i.fix}
                        </span>
                      </span>
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function ImprovementsPanel({ title, items }: { title: string; items: Improvement[] }) {
  return (
    <div className="card p-5">
      <h2 className="text-lg font-bold">{title}</h2>
      <ul className="mt-3 space-y-3">
        {items.map((i) => (
          <li key={i.title} className="flex gap-3 text-sm">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
            <span>
              <strong className="text-navy-900">{i.title}. </strong>
              <span className="text-slate-700">{i.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 bg-navy-900 py-8 text-center text-sm text-slate-400">
      SafeLink Technologies · FixMyHood design journey
    </footer>
  );
}
