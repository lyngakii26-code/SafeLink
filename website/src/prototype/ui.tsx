import type { Dispatch, ReactNode } from 'react';
import { ArrowLeft, Battery, CircleHelp, Phone, Signal, SignalZero, Type } from 'lucide-react';
import type { Action, Report, State } from './state';
import { formatAt } from './state';
import type { T } from './i18n';
import { areaById, areas, sourceLabel, statusMeta, subById, type AreaId, type Status } from './data';

export interface ScreenProps {
  state: State;
  dispatch: Dispatch<Action>;
  t: T;
}

export function PhoneFrame({ state, children, overlay }: { state: State; children: ReactNode; overlay?: ReactNode }) {
  const { sim } = state;
  return (
    <div className="relative mx-auto w-[360px] max-w-full rounded-[2.75rem] bg-navy-950 p-3 shadow-lift ring-1 ring-black/40">
      <div
        className="relative flex h-[720px] flex-col overflow-hidden rounded-[2.2rem] bg-white text-slate-800"
        style={{ fontSize: sim.largeText ? 17 : 14 }}
        lang={sim.lang === 'sw' ? 'sw' : 'en'}
      >
        <div className="flex h-8 shrink-0 items-center justify-between bg-navy-900 px-6 text-[11px] font-semibold text-white">
          <span>{formatAt(sim.now, sim.lang).split(' ')[1]}</span>
          <span className="absolute left-1/2 top-1.5 h-5 w-24 -translate-x-1/2 rounded-full bg-navy-950" aria-hidden />
          <span className="flex items-center gap-1.5">
            {sim.online ? (
              <Signal className="h-3.5 w-3.5" aria-label="Online" />
            ) : (
              <SignalZero className="h-3.5 w-3.5 text-red-300" aria-label="No connection" />
            )}
            <Battery className="h-4 w-4" aria-hidden />
          </span>
        </div>
        {children}
        {overlay}
      </div>
    </div>
  );
}

export function AppHeader({ state, dispatch, t, title, onBack }: ScreenProps & { title?: string; onBack?: () => void }) {
  const { sim } = state;
  return (
    <div className="shrink-0 bg-navy-900 px-4 pb-3 pt-2 text-white">
      <div className="flex items-center gap-2">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="-ml-1 flex min-h-11 min-w-11 items-center gap-1 rounded-full px-2 fs-sm font-semibold hover:bg-white/10"
          >
            <ArrowLeft className="h-[1.2em] w-[1.2em]" aria-hidden /> {t.back}
          </button>
        ) : (
          <span className="flex items-center gap-2 font-display fs-lg font-bold">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-500 text-[13px]" aria-hidden>
              F
            </span>
            {t.appName}
          </span>
        )}
        <div className="ml-auto flex items-center gap-1">
          <div className="flex rounded-full bg-white/10 p-0.5" role="group" aria-label={t.language}>
            {(['en', 'sw'] as const).map((l) => (
              <button
                key={l}
                type="button"
                aria-pressed={sim.lang === l}
                onClick={() => dispatch({ type: 'setLang', lang: l })}
                className={`min-h-11 min-w-11 rounded-full px-2 text-[11px] font-bold uppercase ${
                  sim.lang === l ? 'bg-white text-navy-900' : 'text-white/80'
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-pressed={sim.largeText}
            aria-label={t.textSize}
            onClick={() => dispatch({ type: 'toggleLargeText' })}
            className={`flex h-11 w-11 items-center justify-center rounded-full ${sim.largeText ? 'bg-white text-navy-900' : 'bg-white/10'}`}
          >
            <Type className="h-4 w-4" aria-hidden />
          </button>
          <button
            type="button"
            aria-label={t.help}
            onClick={() => dispatch({ type: 'overlay', overlay: 'help' })}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10"
          >
            <CircleHelp className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
      {title && <h2 className="mt-1 font-display fs-xl font-bold text-white">{title}</h2>}
    </div>
  );
}

export function EmergencyBar({ t, dispatch }: Pick<ScreenProps, 't' | 'dispatch'>) {
  return (
    <button
      type="button"
      onClick={() => dispatch({ type: 'overlay', overlay: 'emergency' })}
      className="flex min-h-10 w-full shrink-0 items-center justify-center gap-2 bg-red-700 px-3 fs-xs font-semibold text-white hover:bg-red-800"
    >
      <Phone className="h-3.5 w-3.5" aria-hidden /> {t.emergencyBar}
    </button>
  );
}

export function BigButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'quiet' | 'danger';
  className?: string;
  type?: 'button' | 'submit';
}) {
  const v = {
    primary: 'bg-accent-600 text-white hover:bg-accent-700',
    secondary: 'bg-white text-navy-900 ring-1 ring-slate-300 hover:ring-navy-900',
    quiet: 'bg-mist text-navy-900 hover:bg-accent-50',
    danger: 'bg-red-700 text-white hover:bg-red-800',
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 fs-base font-semibold transition ${v} ${className}`}
    >
      {children}
    </button>
  );
}

/** Status always shows an icon and words, never colour alone. */
export function StatusChip({ status, lang, small = false }: { status: Status; lang: 'en' | 'sw'; small?: boolean }) {
  const m = statusMeta[status];
  const Icon = m.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${m.tone} ${small ? 'fs-xs' : 'fs-sm'}`}>
      <Icon className="h-[1.05em] w-[1.05em]" aria-hidden />
      {m.label[lang]}
    </span>
  );
}

export function ReportCard({ r, props, compact = false }: { r: Report; props: ScreenProps; compact?: boolean }) {
  const { state, dispatch, t } = props;
  const lang = state.sim.lang;
  const sub = subById(r.sub);
  const Icon = sub.icon;
  const desc = r.piiPending ? t.pendingReview : r.description;
  return (
    <li>
      <button
        type="button"
        onClick={() => dispatch({ type: 'go', screen: 'detail', ref: r.ref })}
        className="flex w-full gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-slate-200 transition hover:ring-accent-300"
      >
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            r.kind === 'safety' ? 'bg-rose-50 text-rose-700' : 'bg-sky-50 text-sky-700'
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block fs-xs font-semibold uppercase tracking-wide text-slate-600">
            {r.kind === 'safety' ? t.safety : t.service}
          </span>
          <span className="block fs-sm font-bold text-navy-900">
            {sub.label[lang]} · {areaById(r.area).label[lang]}
          </span>
          {!compact && <span className={`mt-0.5 line-clamp-2 block fs-xs ${r.piiPending ? 'italic text-slate-600' : 'text-slate-600'}`}>{desc}</span>}
          <span className="mt-1 block fs-xs text-slate-600">
            {r.kind === 'safety' ? t.happenedAt : t.startedAt}: <strong className="text-navy-900">{formatAt(r.eventAt, lang)}</strong> ·{' '}
            {t.submittedAt}: {formatAt(r.submittedAt, lang)}
          </span>
          <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
            <StatusChip status={r.status} lang={lang} small />
            <span className="fs-xs text-slate-600">{sourceLabel[r.source][lang]}</span>
          </span>
        </span>
      </button>
    </li>
  );
}

/** Schematic neighbourhood map. Zones are generalised areas, each labelled with text and a count. */
export function NeighbourhoodMap({
  reports,
  props,
  height = 150,
  onSelect,
  selected,
}: {
  reports: Report[];
  props: ScreenProps;
  height?: number;
  onSelect?: (a: AreaId) => void;
  selected?: AreaId | 'all';
}) {
  const lang = props.state.sim.lang;
  const counts = new Map<AreaId, { safety: number; service: number }>();
  reports.forEach((r) => {
    const c = counts.get(r.area) ?? { safety: 0, service: 0 };
    c[r.kind] += 1;
    counts.set(r.area, c);
  });
  return (
    <div className="relative overflow-hidden rounded-2xl bg-[#e8eef5] ring-1 ring-slate-200" style={{ height }}>
      <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M0 160 L300 110" stroke="#fff" strokeWidth="14" />
        <text x="250" y="104" fontSize="8" fill="#64748b">Thika Rd</text>
        <path d="M140 0 V220" stroke="#fff" strokeWidth="8" />
        <path d="M30 30 h70 v50 h-70 z" fill="#dbe7d3" />
        <path d="M200 20 Q260 60 290 40" stroke="#fff" strokeWidth="6" fill="none" />
      </svg>
      <ul className="absolute inset-0" aria-label="Map of report zones">
        {areas.map((a) => {
          const c = counts.get(a.id);
          const total = c ? c.safety + c.service : 0;
          const isSel = selected === a.id;
          return (
            <li key={a.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${(a.x / 300) * 100}%`, top: `${(a.y / 220) * 100}%` }}>
              <button
                type="button"
                disabled={!onSelect}
                onClick={() => onSelect?.(a.id)}
                aria-pressed={onSelect ? isSel : undefined}
                aria-label={`${a.label[lang]}: ${total}`}
                className={`flex flex-col items-center rounded-xl px-1.5 py-1 text-[10px] font-semibold leading-tight shadow-sm ring-1 transition ${
                  isSel ? 'bg-navy-900 text-white ring-navy-900' : 'bg-white/95 text-navy-900 ring-slate-300'
                } ${onSelect ? 'hover:ring-accent-500' : ''}`}
              >
                <span className="whitespace-nowrap">{a.label[lang]}</span>
                {total > 0 && (
                  <span className="mt-0.5 flex gap-1">
                    {c!.safety > 0 && <span className="rounded bg-rose-100 px-1 text-rose-800">▲ {c!.safety}</span>}
                    {c!.service > 0 && <span className="rounded bg-sky-100 px-1 text-sky-800">● {c!.service}</span>}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="absolute bottom-1 right-2 text-[9px] text-slate-600">Schematic · © OpenStreetMap contributors</p>
    </div>
  );
}

export function Scroll({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`no-scrollbar flex-1 overflow-y-auto ${className}`}>{children}</div>;
}

export function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} role="alert" className="mt-1 fs-xs font-semibold text-red-700">
      ⚠ {msg}
    </p>
  );
}
