import { Info, ListIcon, Map as MapIcon } from 'lucide-react';
import { areas, type AreaId } from '../data';
import { filterReports, type Filters } from '../state';
import { AppHeader, NeighbourhoodMap, ReportCard, Scroll, type ScreenProps } from '../ui';

function Chips<V extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: V;
  options: { v: V; label: string }[];
  onChange: (v: V) => void;
}) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4">
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          aria-pressed={value === o.v}
          onClick={() => onChange(o.v)}
          className={`min-h-11 shrink-0 rounded-full px-3 fs-xs font-semibold ring-1 transition ${
            value === o.v ? 'bg-navy-900 text-white ring-navy-900' : 'bg-white text-slate-700 ring-slate-300 hover:ring-navy-900'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function DiscoverScreen(props: ScreenProps) {
  const { state, dispatch, t } = props;
  const lang = state.sim.lang;
  const f = state.filters;
  const set = (filters: Partial<Filters>) => dispatch({ type: 'setFilters', filters });
  const results = filterReports(state);
  const mapAllowed = !state.sim.lowData;
  const view = mapAllowed ? f.view : 'list';
  // Map counts ignore the area filter so other zones stay visible for comparison.
  const forMap = filterReports({ ...state, filters: { ...f, area: 'all' } });

  return (
    <>
      <AppHeader {...props} onBack={() => dispatch({ type: 'go', screen: 'home' })} title={t.discoverTitle} />
      <div className="shrink-0 space-y-2 border-b border-slate-200 bg-white px-4 py-3">
        <Chips
          label={t.category}
          value={f.kind}
          onChange={(v) => set({ kind: v })}
          options={[
            { v: 'all', label: t.all },
            { v: 'safety', label: t.safety },
            { v: 'service', label: t.service },
          ]}
        />
        <Chips
          label={t.time}
          value={f.range}
          onChange={(v) => set({ range: v })}
          options={[
            { v: '24h', label: t.last24 },
            { v: '7d', label: t.last7 },
            { v: '30d', label: t.last30 },
          ]}
        />
        <div className="flex items-center gap-2">
          <label htmlFor="fmh-area" className="sr-only">
            {t.location}
          </label>
          <select
            id="fmh-area"
            value={f.area}
            onChange={(e) => set({ area: e.target.value as AreaId | 'all' })}
            className="min-h-10 flex-1 rounded-xl border border-slate-300 bg-white px-2 fs-sm text-navy-900"
          >
            <option value="all">{t.allAreas}</option>
            {areas.map((a) => (
              <option key={a.id} value={a.id}>
                {a.label[lang]}
              </option>
            ))}
          </select>
          <div className="flex rounded-full bg-mist p-0.5" role="group" aria-label="Map or list">
            <button
              type="button"
              disabled={!mapAllowed}
              aria-pressed={view === 'map'}
              onClick={() => set({ view: 'map' })}
              className={`flex min-h-11 items-center gap-1 rounded-full px-2.5 fs-xs font-semibold disabled:opacity-40 ${view === 'map' ? 'bg-navy-900 text-white' : 'text-slate-700'}`}
            >
              <MapIcon className="h-3.5 w-3.5" aria-hidden /> {t.map}
            </button>
            <button
              type="button"
              aria-pressed={view === 'list'}
              onClick={() => set({ view: 'list' })}
              className={`flex min-h-11 items-center gap-1 rounded-full px-2.5 fs-xs font-semibold ${view === 'list' ? 'bg-navy-900 text-white' : 'text-slate-700'}`}
            >
              <ListIcon className="h-3.5 w-3.5" aria-hidden /> {t.list}
            </button>
          </div>
        </div>
      </div>
      <Scroll className="bg-mist p-4">
        {view === 'map' ? (
          <>
            <NeighbourhoodMap
              reports={forMap}
              props={props}
              height={220}
              selected={f.area}
              onSelect={(a) => set({ area: f.area === a ? 'all' : a })}
            />
            <p className="mt-2 fs-xs text-slate-600">{t.mapNote}</p>
          </>
        ) : (
          !mapAllowed && <p className="mb-2 rounded-xl bg-white p-2 fs-xs text-slate-600 ring-1 ring-slate-200">{t.mapLowData}</p>
        )}
        <p className="mt-3 px-1 fs-sm font-semibold text-navy-900" aria-live="polite">
          {t.reportsIn(results.length)}
        </p>
        <ul className="mt-2 space-y-2">
          {results.map((r) => (
            <ReportCard key={r.ref} r={r} props={props} />
          ))}
        </ul>
        {results.length === 0 && <p className="py-8 text-center fs-sm text-slate-600">{t.noResults}</p>}
        <p className="mt-4 flex gap-2 rounded-xl bg-white p-3 fs-xs text-slate-600 ring-1 ring-slate-200">
          <Info className="h-4 w-4 shrink-0 text-accent-700" aria-hidden /> {t.countNote}
        </p>
      </Scroll>
    </>
  );
}
