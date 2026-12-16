import { ChevronRight, CloudOff, Droplets, Inbox, ListIcon, Map as MapIcon, Megaphone, ShieldAlert } from 'lucide-react';
import { filterReports } from '../state';
import { AppHeader, EmergencyBar, NeighbourhoodMap, ReportCard, Scroll, type ScreenProps } from '../ui';

export default function HomeScreen(props: ScreenProps) {
  const { state, dispatch, t } = props;
  const visible = filterReports({ ...state, filters: { ...state.filters, kind: 'all', area: 'all', range: '7d' } });
  const mineCount = state.reports.filter((r) => r.mine || r.following).length;

  return (
    <>
      <AppHeader {...props} />
      <EmergencyBar t={t} dispatch={dispatch} />
      <Scroll className="bg-mist">
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <p className="fs-sm font-semibold text-navy-900">{t.area}</p>
            <div className="flex rounded-full bg-white p-0.5 ring-1 ring-slate-200" role="group" aria-label="View mode">
              <button
                type="button"
                aria-pressed={!state.sim.lowData}
                onClick={() => state.sim.lowData && dispatch({ type: 'toggleLowData' })}
                className={`flex min-h-11 items-center gap-1 rounded-full px-2.5 fs-xs font-semibold ${!state.sim.lowData ? 'bg-navy-900 text-white' : 'text-slate-600'}`}
              >
                <MapIcon className="h-3.5 w-3.5" aria-hidden /> {t.mapFeed}
              </button>
              <button
                type="button"
                aria-pressed={state.sim.lowData}
                onClick={() => !state.sim.lowData && dispatch({ type: 'toggleLowData' })}
                className={`flex min-h-11 items-center gap-1 rounded-full px-2.5 fs-xs font-semibold ${state.sim.lowData ? 'bg-navy-900 text-white' : 'text-slate-600'}`}
              >
                <ListIcon className="h-3.5 w-3.5" aria-hidden /> {t.lowData}
              </button>
            </div>
          </div>

          {state.outbox.length > 0 && (
            <div className="flex items-center gap-3 rounded-2xl bg-amber-50 p-3 ring-1 ring-amber-300" role="status">
              <CloudOff className="h-5 w-5 shrink-0 text-amber-800" aria-hidden />
              <p className="flex-1 fs-sm text-amber-900">
                <strong>{t.outbox}:</strong> {t.outboxWaiting(state.outbox.length)}
              </p>
              <button type="button" onClick={() => dispatch({ type: 'retry' })} className="min-h-10 rounded-full bg-amber-700 px-3 fs-xs font-semibold text-white">
                {t.tryAgain}
              </button>
            </div>
          )}

          {!state.sim.lowData && (
            <button
              type="button"
              onClick={() => dispatch({ type: 'go', screen: 'discover' })}
              className="block w-full text-left"
              aria-label={t.openMap}
            >
              <span className="relative block">
                <NeighbourhoodMap reports={visible} props={props} height={150} />
                <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-navy-900 px-2.5 py-1 fs-xs font-semibold text-white shadow">
                  <MapIcon className="h-3.5 w-3.5" aria-hidden /> {t.openMap}
                </span>
              </span>
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            {[
              { kind: 'safety' as const, icon: ShieldAlert, label: t.safety, tone: 'bg-rose-50 text-rose-700' },
              { kind: 'service' as const, icon: Droplets, label: t.service, tone: 'bg-sky-50 text-sky-700' },
            ].map((c) => (
              <button
                key={c.kind}
                type="button"
                onClick={() => {
                  dispatch({ type: 'setFilters', filters: { kind: c.kind, area: 'all' } });
                  dispatch({ type: 'go', screen: 'discover' });
                }}
                className="flex min-h-14 items-center gap-2 rounded-2xl bg-white p-3 text-left ring-1 ring-slate-200 hover:ring-accent-300"
              >
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.tone}`}>
                  <c.icon className="h-5 w-5" aria-hidden />
                </span>
                <span className="fs-sm font-semibold leading-tight text-navy-900">{c.label}</span>
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between px-1 pb-2 pt-1">
              <h3 className="font-sans fs-sm font-semibold uppercase tracking-wide text-slate-600">{t.recent}</h3>
              <button
                type="button"
                onClick={() => {
                  dispatch({ type: 'setFilters', filters: { kind: 'all', area: 'all' } });
                  dispatch({ type: 'go', screen: 'discover' });
                }}
                className="min-h-11 fs-xs font-semibold text-accent-700"
              >
                {t.seeAll}
              </button>
            </div>
            <ul className="space-y-2">
              {visible.slice(0, 3).map((r) => (
                <ReportCard key={r.ref} r={r} props={props} compact />
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => dispatch({ type: 'go', screen: 'mine' })}
            className="flex min-h-14 w-full items-center gap-3 rounded-2xl bg-white p-3 text-left ring-1 ring-slate-200 hover:ring-accent-300"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
              <Inbox className="h-5 w-5" aria-hidden />
            </span>
            <span className="flex-1 fs-sm font-semibold text-navy-900">{t.myReports}</span>
            <span className="rounded-full bg-navy-900 px-2 py-0.5 fs-xs font-bold text-white">{mineCount}</span>
            <ChevronRight className="h-5 w-5 text-slate-400" aria-hidden />
          </button>
        </div>
      </Scroll>
      <div className="shrink-0 border-t border-slate-200 bg-white p-3">
        <button
          type="button"
          onClick={() => dispatch({ type: 'startReport' })}
          className="flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-accent-600 fs-lg font-bold text-white shadow-[0_10px_30px_-12px_rgb(31_85_230/0.9)] hover:bg-accent-700"
        >
          <Megaphone className="h-5 w-5" aria-hidden /> {t.reportConcern}
        </button>
        <p className="mt-1.5 text-center fs-xs text-slate-600">{t.reportHint}</p>
      </div>
    </>
  );
}
