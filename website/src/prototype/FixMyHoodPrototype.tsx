import { useEffect, useReducer, type ReactNode } from 'react';
import { Clock, ListIcon, LocateFixed, LocateOff, RotateCcw, Wifi, WifiOff } from 'lucide-react';
import { initialState, reducer, formatAt } from './state';
import { presetState, type PresetId } from './presets';
import PhoneApp from './PhoneApp';
import ModeratorConsole from './ModeratorConsole';

function Toggle({
  label,
  on,
  onChange,
  onLabel,
  offLabel,
  icon,
}: {
  label: string;
  on: boolean;
  onChange: (v: boolean) => void;
  onLabel: string;
  offLabel: string;
  icon: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5">
      <span className="flex items-center gap-2 text-sm font-medium text-navy-900">
        {icon}
        {label}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={`${label}: ${on ? onLabel : offLabel}`}
        onClick={() => onChange(!on)}
        className={`relative inline-flex h-8 w-[112px] shrink-0 items-center rounded-full px-1 text-xs font-semibold transition ${
          on ? 'bg-accent-600 text-white' : 'bg-slate-200 text-slate-800'
        }`}
      >
        <span className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow transition-all ${on ? 'left-[calc(100%-1.75rem)]' : 'left-1'}`} aria-hidden />
        <span className={`w-full ${on ? 'pl-2 pr-7 text-left' : 'pl-8 text-left'}`}>{on ? onLabel : offLabel}</span>
      </button>
    </div>
  );
}

export const prototypeScreens: { id: PresetId; n: number; title: string; purpose: string }[] = [
  { id: 'home', n: 1, title: 'Neighbourhood dashboard', purpose: 'Entry point' },
  { id: 'discover', n: 2, title: 'Map and list discovery', purpose: 'Filters and navigation' },
  { id: 'details', n: 3, title: 'Category and details', purpose: 'Main task flow' },
  { id: 'where', n: 4, title: 'Location and privacy', purpose: 'Privacy preview' },
  { id: 'review', n: 5, title: 'Review and submit', purpose: 'Error prevention' },
  { id: 'confirm', n: 6, title: 'Submission confirmation', purpose: 'Feedback and confirmation' },
  { id: 'detail', n: 7, title: 'Report details and updates', purpose: 'Status, follow and flag' },
  { id: 'offline', n: 8, title: 'Not sent yet (offline)', purpose: 'Error and recovery' },
  { id: 'emergency', n: 9, title: 'Emergency guidance', purpose: 'Human support and escalation' },
];

export default function FixMyHoodPrototype() {
  const [state, dispatch] = useReducer(reducer, undefined, () => initialState('en'));
  const { sim } = state;

  // Auto-send the outbox shortly after the connection returns.
  useEffect(() => {
    if (!sim.online || state.outbox.length === 0) return;
    const id = window.setTimeout(() => dispatch({ type: 'flushOutbox' }), 1500);
    return () => window.clearTimeout(id);
  }, [sim.online, state.outbox.length]);

  useEffect(() => {
    if (!state.toast) return;
    const id = window.setTimeout(() => dispatch({ type: 'dismissToast' }), 5000);
    return () => window.clearTimeout(id);
  }, [state.toast]);

  const jump = (id: PresetId) => {
    const p = presetState(id, sim.lang);
    dispatch({ type: 'load', state: { ...p, sim: { ...p.sim, largeText: sim.largeText } } });
  };

  return (
    <div className="space-y-12">
      <div className="grid gap-10 lg:grid-cols-[400px_1fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <PhoneApp state={state} dispatch={dispatch} />
          <p className="mt-4 text-center text-xs text-slate-600">
            Fully interactive with test data. Simulated functions are labelled; nothing is sent to real services.
          </p>
        </div>

        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-bold">Jump to a screen</h3>
            <ol className="mt-4 grid gap-2 sm:grid-cols-2">
              {prototypeScreens.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => jump(s.id)}
                    className="flex w-full items-center gap-3 rounded-xl border border-slate-200 px-3 py-2.5 text-left transition hover:border-accent-600 hover:bg-accent-50"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-mist text-xs font-bold text-navy-900">{s.n}</span>
                    <span>
                      <span className="block text-sm font-semibold text-navy-900">{s.title}</span>
                      <span className="block text-xs text-slate-600">{s.purpose}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Simulate conditions</h3>
              <button
                type="button"
                onClick={() => dispatch({ type: 'reset' })}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Reset demo
              </button>
            </div>
            <div className="mt-2 divide-y divide-slate-100">
              <Toggle
                label="Network"
                on={sim.online}
                onChange={(v) => dispatch({ type: 'setOnline', online: v })}
                onLabel="Online"
                offLabel="Offline"
                icon={sim.online ? <Wifi className="h-4 w-4 text-accent-700" aria-hidden /> : <WifiOff className="h-4 w-4 text-amber-700" aria-hidden />}
              />
              <Toggle
                label="Location access"
                on={sim.gpsAvailable}
                onChange={(v) => dispatch({ type: 'setGps', available: v })}
                onLabel="Allowed"
                offLabel="Denied"
                icon={sim.gpsAvailable ? <LocateFixed className="h-4 w-4 text-accent-700" aria-hidden /> : <LocateOff className="h-4 w-4 text-amber-700" aria-hidden />}
              />
              <Toggle
                label="Low-data list mode"
                on={sim.lowData}
                onChange={() => dispatch({ type: 'toggleLowData' })}
                onLabel="On"
                offLabel="Off"
                icon={<ListIcon className="h-4 w-4 text-accent-700" aria-hidden />}
              />
              <div className="flex flex-wrap items-center justify-between gap-3 py-2.5">
                <span className="flex items-center gap-2 text-sm font-medium text-navy-900">
                  <Clock className="h-4 w-4 text-accent-700" aria-hidden /> Time: {formatAt(sim.now, 'en')}
                </span>
                <span className="flex gap-2">
                  {[
                    [60, '+1 hour'],
                    [1440, '+1 day'],
                  ].map(([m, l]) => (
                    <button
                      key={l}
                      type="button"
                      onClick={() => dispatch({ type: 'advanceClock', minutes: m as number })}
                      className="rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:border-navy-900"
                    >
                      {l}
                    </button>
                  ))}
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-6">
              <p className="eyebrow">Success path</p>
              <h3 className="mt-2 font-bold">Brian reports a past mugging</h3>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
                <li>Tap Report a concern, choose Community safety, then Mugging or robbery</li>
                <li>Answer “No, it already happened”, describe it, pick Yesterday and 23:38</li>
                <li>Tap Use my location (Near Gate C) and check the privacy preview</li>
                <li>Review, then Send report</li>
                <li>Note the reference and the “Community-reported · unverified” status</li>
                <li>In the moderator console, record an official confirmation and watch the update arrive</li>
              </ol>
            </div>
            <div className="card p-6">
              <p className="eyebrow text-amber-800">Error and recovery path</p>
              <h3 className="mt-2 font-bold">Grace reports a water cut with no signal</h3>
              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
                <li>Set Network to Offline and Location to Denied</li>
                <li>Report a Service disruption, Water shortage, and tap Continue with the form empty to see the errors</li>
                <li>Fill it in, choose Highpoint, and see the duplicate prompt; choose “Mine is a different issue”</li>
                <li>See “Not sent yet”. Tap Try again: it stays saved, no duplicate</li>
                <li>Set Network to Online and watch it send itself</li>
                <li>Also try typing a phone number in the description to see the privacy warning</li>
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold">Secondary user: the moderator’s view</h3>
        <p className="mt-2 max-w-3xl text-slate-700">
          Moderators remove identifying details, merge duplicates, review flags and record status changes. Every change
          is added to the report’s public history and sent to residents who follow it.
        </p>
        <div className="mt-5">
          <ModeratorConsole state={state} dispatch={dispatch} />
        </div>
      </div>
    </div>
  );
}
