import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Plus, X } from 'lucide-react';
import { Footer, HighlightContext, IssuesPanel, Mark, PageHeader, Phone, TopNav, type Issue } from '../shared';

/* Prototype 1 · Map-First. The first design direction, kept as it was so its problems can be seen. */

type Screen = 'loading' | 'map' | 'place' | 'form' | 'done';
type Cat = 'safety' | 'road' | 'light' | 'water';

interface Pin {
  id: number;
  x: number;
  y: number;
  cat: Cat;
  title: string;
  by: string;
  coords: string;
  time: string;
}

const COLOR: Record<Cat, string> = { safety: '#dc2626', road: '#2563eb', light: '#f59e0b', water: '#0ea5e9' };

const PINS: Pin[] = [
  // Five reports near Gate C sit almost on top of each other.
  { id: 1, x: 152, y: 92, cat: 'safety', title: 'Witnessed mugging', by: 'Brian Kamau', coords: '-1.09612, 37.01180', time: 'Sun 08:05' },
  { id: 2, x: 156, y: 95, cat: 'light', title: 'Broken streetlight', by: 'Achieng O.', coords: '-1.09618, 37.01187', time: 'Sat 21:10' },
  { id: 3, x: 149, y: 97, cat: 'safety', title: 'Phone snatched', by: 'Kevin M.', coords: '-1.09620, 37.01174', time: 'Fri 19:40' },
  { id: 4, x: 158, y: 90, cat: 'road', title: 'Flooded road', by: 'Mary W.', coords: '-1.09609, 37.01191', time: 'Sun 07:30' },
  { id: 5, x: 153, y: 99, cat: 'safety', title: 'Unsafe dark path', by: 'Peter N.', coords: '-1.09624, 37.01182', time: 'Thu 22:15' },
  { id: 6, x: 238, y: 70, cat: 'water', title: 'No water in block C', by: 'Grace Njeri', coords: '-1.09450, 37.01420', time: 'Sat 06:00' },
  { id: 7, x: 80, y: 150, cat: 'road', title: 'Pothole on access road', by: 'James K.', coords: '-1.09810, 37.00950', time: 'Wed 16:20' },
  { id: 8, x: 245, y: 175, cat: 'light', title: 'Streetlight out', by: 'Faith A.', coords: '-1.09902, 37.01455', time: 'Tue 20:05' },
];

const ISSUES: Issue[] = [
  { id: 1, title: 'Pins pile up around Gate C', kind: 'Usability', ref: 'Aesthetic and minimalist design', problem: 'Five reports near Gate C overlap into one unreadable cluster, so residents cannot tell what happened there.', tryIt: 'Try to tap each of the pins near Gate C. Most are hidden under each other.', fix: 'Reports are grouped into generalised area zones that show a count for safety (▲) and service (●) reports.', screen: 'map' },
  { id: 2, title: 'The map is the only way in', kind: 'Accessibility', ref: 'AR06', problem: 'There is no list of reports. Screen-reader users and residents who are not confident with maps cannot reach any report.', tryIt: 'Look for a list or text view. There is none.', fix: 'Every report is a readable card. A Map/List toggle and a low-data list mode give full access without the map.', screen: 'map' },
  { id: 3, title: 'Heavy map download on every visit', kind: 'Connectivity', ref: 'CR04', problem: 'The full map loads about 1.8 MB each time the app opens, which is slow and costly on Juja mobile bundles.', tryIt: 'Watch the loading screen and the data counter. Go back to the map from the form and it loads again.', fix: 'The dashboard shows a small map preview, and low-data mode removes the map completely.', screen: 'loading' },
  { id: 4, title: 'Colour is the only clue', kind: 'Accessibility', ref: 'AR04', problem: 'Pins are red, blue, orange or light blue with no words or legend, so colour-blind residents cannot tell them apart.', tryIt: 'Without tapping, try to tell a safety report from a road report.', fix: 'Statuses pair an icon with words, and map zones use ▲ and ● symbols with counts.', screen: 'map' },
  { id: 5, title: 'Exact location is made public', kind: 'Privacy and ethics', ref: 'ER02', problem: 'The pin is placed exactly where the incident happened and its coordinates are shown to everyone, which can expose a home or a victim.', tryIt: 'Tap the map to drop a pin and read the coordinates. On the map, tap any pin to see its exact coordinates.', fix: 'Residents choose a general area or landmark. Exact positions are visible to moderators only, and a privacy preview shows what others will see.', screen: 'place' },
  { id: 6, title: "The reporter's name is shown", kind: 'Privacy and ethics', ref: 'ER01', problem: 'Every report shows who posted it, so residents fear retaliation and hold back safety reports.', tryIt: 'Tap a pin and read "Posted by". In the form, the name field is filled in for you.', fix: 'Reporter identity is private by default and never shown to other residents.', screen: 'form' },
  { id: 7, title: 'One unclear "Time" field', kind: 'Usability', ref: 'FR04 · DR03', problem: 'There is a single "Time" field that defaults to now. Readers cannot tell whether a time is when the incident happened or when it was posted.', tryIt: 'Open the form and look at the Time field.', fix: 'Every report records when it happened separately from when it was submitted, and cards show both.', screen: 'form' },
  { id: 8, title: '"Posted!" and nothing else', kind: 'Usability', ref: 'UR03 · FR09', problem: 'After sending, there is no reference number, no status and no way to follow the report.', tryIt: 'Send a report and look at the confirmation.', fix: 'Confirmation shows a reference, the submission time, the initial status and a note that receipt is not verification. The reporter follows it automatically.', screen: 'done' },
];

function MapView({ onPin, placing, placed, onPlace }: { onPin?: (p: Pin) => void; placing?: boolean; placed?: { x: number; y: number }; onPlace?: (x: number, y: number) => void }) {
  return (
    <div
      className="relative flex-1 overflow-hidden bg-[#e8eef5]"
      onClick={(e) => {
        if (!placing || !onPlace) return;
        const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
        onPlace(((e.clientX - r.left) / r.width) * 300, ((e.clientY - r.top) / r.height) * 300);
      }}
    >
      <svg viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <path d="M0 210 L300 140" stroke="#fff" strokeWidth="16" />
        <path d="M150 0 V300" stroke="#fff" strokeWidth="9" />
        <path d="M30 0 L120 300" stroke="#fff" strokeWidth="7" />
        <path d="M200 30 Q260 80 300 60" stroke="#fff" strokeWidth="6" fill="none" />
        <rect x="20" y="20" width="80" height="55" rx="6" fill="#dbe7d3" />
        <rect x="200" y="200" width="70" height="60" rx="6" fill="#dbe7d3" />
        <text x="164" y="80" fontSize="8" fill="#64748b">Gate C</text>
        <text x="40" y="52" fontSize="8" fill="#64748b">JKUAT</text>
      </svg>
      {PINS.map((p) => (
        <button
          key={p.id}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPin?.(p);
          }}
          className="absolute h-4 w-4 -translate-x-1/2 -translate-y-full rounded-full border-2 border-white shadow"
          style={{ left: `${(p.x / 300) * 100}%`, top: `${(p.y / 300) * 100}%`, background: COLOR[p.cat] }}
          aria-label="Report pin"
        />
      ))}
      {placed && (
        <span
          className="absolute h-5 w-5 -translate-x-1/2 -translate-y-full rounded-full border-2 border-white bg-navy-900 shadow-lg"
          style={{ left: `${(placed.x / 300) * 100}%`, top: `${(placed.y / 300) * 100}%` }}
          aria-hidden
        />
      )}
    </div>
  );
}

function PhoneApp({ screen, go, dataMb, setDataMb }: { screen: Screen; go: (s: Screen) => void; dataMb: number; setDataMb: (n: number) => void }) {
  const [pin, setPin] = useState<Pin | null>(null);
  const [placed, setPlaced] = useState<{ x: number; y: number } | undefined>();
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    if (screen !== 'loading') return;
    const id = window.setTimeout(() => {
      setDataMb(Math.round((dataMb + 1.8) * 10) / 10);
      go('map');
    }, 1800);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen]);

  const header = (
    <div className="flex shrink-0 items-center justify-between bg-navy-900 px-4 py-2.5 text-white">
      <span className="font-display text-base font-bold">FixMyHood</span>
      <span className="text-[11px] text-slate-300">Data used: {dataMb.toFixed(1)} MB</span>
    </div>
  );

  if (screen === 'loading') {
    return (
      <>
        {header}
        <Mark id={3} className="m-3 flex flex-1 flex-col items-center justify-center gap-3 rounded-xl bg-slate-100">
          <Loader2 className="h-8 w-8 animate-spin text-slate-500" aria-hidden />
          <p className="text-sm font-semibold text-slate-600">Loading map tiles…</p>
          <p className="text-xs text-slate-500">Downloading 1.8 MB</p>
        </Mark>
      </>
    );
  }

  if (screen === 'map' || screen === 'place') {
    const placing = screen === 'place';
    return (
      <>
        {header}
        <div className="flex shrink-0 items-center gap-1 overflow-x-auto bg-white px-3 py-2 no-scrollbar">
          {['All', 'Safety', 'Roads', 'Last 24h'].map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              className={`h-7 shrink-0 rounded-full px-2.5 text-[11px] font-semibold ${filter === f ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-500'}`}
            >
              {f}
            </button>
          ))}
          <Mark id={2} className="ml-auto shrink-0 rounded-full">
            <span className="block rounded-full bg-slate-100 px-2.5 py-1 text-[11px] text-slate-400">No list view</span>
          </Mark>
        </div>
        <div className="relative flex flex-1 flex-col">
          <Mark id={4} className="flex flex-1 flex-col rounded-none">
            <MapView
              onPin={(p) => !placing && setPin(p)}
              placing={placing}
              placed={placed}
              onPlace={(x, y) => setPlaced({ x, y })}
            />
          </Mark>
          <div className="pointer-events-none absolute left-[44%] top-[24%] h-16 w-16">
            <Mark id={1} className="h-full w-full rounded-full">
              <span />
            </Mark>
          </div>

          {placing ? (
            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-3 shadow-lift">
              <Mark id={5}>
                <p className="text-sm font-semibold text-navy-900">Tap the map to drop a pin exactly where it happened.</p>
                {placed && <p className="mt-1 font-mono text-xs text-slate-600">-1.0{(9600 + Math.round(placed.y)).toString()}, 37.0{(1000 + Math.round(placed.x)).toString()}</p>}
              </Mark>
              <div className="mt-2 flex gap-2">
                <button type="button" onClick={() => go('map')} className="h-9 flex-1 rounded-xl bg-slate-100 text-sm font-semibold">
                  Cancel
                </button>
                <button type="button" disabled={!placed} onClick={() => go('form')} className="h-9 flex-1 rounded-xl bg-accent-600 text-sm font-semibold text-white disabled:opacity-40">
                  Continue
                </button>
              </div>
            </div>
          ) : pin ? (
            <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-white p-3 shadow-lift">
              <div className="flex items-start justify-between">
                <p className="text-sm font-bold text-navy-900">{pin.title}</p>
                <button type="button" aria-label="Close" onClick={() => setPin(null)} className="h-6 w-6">
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>
              <Mark id={7}>
                <p className="text-xs text-slate-500">Time: {pin.time}</p>
              </Mark>
              <Mark id={5} className="mt-1">
                <p className="font-mono text-xs text-slate-500">Location: {pin.coords}</p>
              </Mark>
              <Mark id={6} className="mt-1">
                <p className="text-xs text-slate-500">Posted by {pin.by}</p>
              </Mark>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setPlaced(undefined);
                go('place');
              }}
              className="absolute bottom-4 right-4 flex h-12 items-center gap-1 rounded-full bg-accent-600 px-4 text-sm font-bold text-white shadow-lift"
            >
              <Plus className="h-4 w-4" aria-hidden /> Report here
            </button>
          )}
        </div>
      </>
    );
  }

  if (screen === 'form') {
    return (
      <>
        {header}
        <div className="flex-1 space-y-3 overflow-y-auto bg-white p-4 no-scrollbar">
          <h2 className="font-display text-lg font-bold">New report</h2>
          <Mark id={6}>
            <label className="block text-xs font-semibold text-slate-600">
              Your name (shown on the report)
              <input defaultValue="Brian Kamau" className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-2 text-sm" />
            </label>
          </Mark>
          <label className="block text-xs font-semibold text-slate-600">
            Category
            <select className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-2 text-sm">
              <option>Safety incident</option>
              <option>Flooded or damaged road</option>
              <option>Broken streetlight</option>
              <option>Water problem</option>
            </select>
          </label>
          <label className="block text-xs font-semibold text-slate-600">
            Description
            <textarea rows={3} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm" placeholder="What happened?" />
          </label>
          <Mark id={7}>
            <label className="block text-xs font-semibold text-slate-600">
              Time
              <input type="time" defaultValue="10:00" className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-2 text-sm" />
            </label>
          </Mark>
          <p className="font-mono text-[11px] text-slate-500">Pin: exact location attached</p>
        </div>
        <div className="flex shrink-0 gap-2 border-t border-slate-200 p-3">
          <button type="button" onClick={() => go('loading')} className="h-10 flex-1 rounded-xl bg-slate-100 text-sm font-semibold">
            Back to map
          </button>
          <button type="button" onClick={() => go('done')} className="h-10 flex-1 rounded-xl bg-accent-600 text-sm font-semibold text-white">
            Post
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      {header}
      <div className="flex flex-1 flex-col items-center justify-center gap-3 p-6 text-center">
        <Mark id={8} className="flex flex-col items-center p-4">
          <CheckCircle2 className="h-12 w-12 text-emerald-500" aria-hidden />
          <p className="mt-2 font-display text-2xl font-bold">Posted!</p>
        </Mark>
        <button type="button" onClick={() => go('loading')} className="mt-4 h-10 rounded-xl bg-accent-600 px-6 text-sm font-semibold text-white">
          Back to map
        </button>
      </div>
    </>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('loading');
  const [dataMb, setDataMb] = useState(0);
  const [active, setActive] = useState<number | null>(null);
  const [all, setAll] = useState(false);

  return (
    <>
      <TopNav current="/prototype-1/" />
      <PageHeader
        step="Prototype 1 of 3 · first design direction"
        title="Map-First Neighbourhood Explorer"
        summary="The app opens straight onto a map of Juja with a pin for every report. Residents tap pins to read reports and drop a pin to report. It gave strong geographical awareness, but the issues below led us to reject it."
        verdict={{ tone: 'rejected', text: 'Not selected · 8 issues found' }}
        next={{ href: '/prototype-2/', label: 'Next: Prototype 2 · Feed-First' }}
      />
      <main className="container-page grid gap-10 py-10 lg:grid-cols-[400px_1fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <HighlightContext.Provider value={{ active, all }}>
            <Phone>
              <PhoneApp screen={screen} go={setScreen} dataMb={dataMb} setDataMb={setDataMb} />
            </Phone>
          </HighlightContext.Provider>
          <button type="button" onClick={() => setScreen('loading')} className="mx-auto mt-4 block text-sm font-semibold text-accent-700 hover:text-accent-900">
            Restart prototype
          </button>
        </div>
        <IssuesPanel
          issues={ISSUES}
          active={active}
          all={all}
          onToggleAll={() => setAll((v) => !v)}
          onSelect={(i) => {
            setAll(false);
            setActive((a) => (a === i.id ? null : i.id));
            if (i.screen && i.screen !== screen && i.screen !== 'loading') setScreen(i.screen as Screen);
            if (i.screen === 'loading') setScreen('loading');
          }}
        />
      </main>
      <Footer />
    </>
  );
}
