import { useEffect, useState } from 'react';
import { BadgeCheck, CheckCircle2, Droplets, Filter, Plus, ShieldAlert, TriangleAlert, X } from 'lucide-react';
import { Footer, HighlightContext, ImprovementsPanel, IssuesPanel, Mark, PageHeader, Phone, TopNav, type Issue } from '../shared';

/* Prototype 2 · Feed-First. Fixed several Prototype 1 problems, but still had the issues listed below. */

type Screen = 'feed' | 'form' | 'done';
type Kind = 'safety' | 'service';

interface Post {
  id: string;
  kind: Kind;
  title: string;
  area: string;
  happened: string;
  posted: string;
  verified: boolean;
}

const AREAS = ['Gate C', 'Gachororo', 'Highpoint', 'Container', 'Juja South', 'Witeithie'];

const SEED: Post[] = [
  { id: 'r1', kind: 'service', title: 'No water in block C', area: 'Highpoint', happened: 'Sat 06:00', posted: 'Sun 09:40', verified: true },
  { id: 'r2', kind: 'service', title: 'Still no water here', area: 'Highpoint', happened: 'Sat 06:00', posted: 'Sun 09:31', verified: false },
  { id: 'r3', kind: 'service', title: 'Water off in our hostel', area: 'Highpoint', happened: 'Sat 07:00', posted: 'Sun 09:12', verified: true },
  { id: 'r4', kind: 'service', title: 'Power cut on our street', area: 'Juja South', happened: 'Sun 08:30', posted: 'Sun 08:55', verified: false },
  { id: 'r5', kind: 'service', title: 'No water since yesterday', area: 'Highpoint', happened: 'Sat 06:00', posted: 'Sun 08:47', verified: true },
  { id: 'r6', kind: 'service', title: 'Garbage not collected', area: 'Container', happened: 'Fri 10:00', posted: 'Sun 08:20', verified: false },
  { id: 'r7', kind: 'safety', title: 'Mugging on the path', area: 'Gachororo', happened: 'Sat 23:38', posted: 'Sun 08:05', verified: true },
  { id: 'r8', kind: 'safety', title: 'Dark footpath', area: 'Gate C', happened: 'Fri 21:00', posted: 'Fri 22:15', verified: false },
];

const IMPROVED = [
  { title: 'Readable report cards', text: 'Every report is a text card, so screen readers can reach it (Prototype 1, issue 2).' },
  { title: 'Lighter on data', text: 'No map tiles, so the app opens quickly on weak connections (Prototype 1, issue 3).' },
  { title: 'General areas, no names', text: 'Cards show a named area instead of coordinates, and reporters are anonymous (Prototype 1, issues 5 and 6).' },
  { title: 'Two times on every card', text: 'Cards show when it happened and when it was posted (Prototype 1, issue 7).' },
  { title: 'A reference on confirmation', text: 'Sending gives a reference number (Prototype 1, issue 8).' },
];

const ISSUES: Issue[] = [
  { id: 1, title: 'No sense of where', kind: 'Usability', ref: 'Match with the real world', problem: 'Without a map, residents cannot see whether nearby streets share a safety pattern before walking home.', tryIt: 'Try to tell which reports are near Gate C without reading every card.', fix: 'A compact map preview on the dashboard shows generalised zones with counts, next to readable cards.', screen: 'feed' },
  { id: 2, title: 'Water updates bury safety reports', kind: 'Safety', ref: 'Recognition rather than recall', problem: 'Six water and service posts push the night-time mugging report below the fold.', tryIt: 'Scroll the feed and find the mugging report.', fix: 'Category shortcuts and filters by category, area and time sit on the dashboard.', screen: 'feed' },
  { id: 3, title: 'A vague "Verified" badge', kind: 'Privacy and ethics', ref: 'ER05', problem: 'Some posts say "Verified" without saying who verified them or what that means.', tryIt: 'Find a post marked Verified and try to work out who confirmed it.', fix: 'A six-stage lifecycle with plain-language explanations: community-reported, corroborated (5+ residents) and officially confirmed by a named source.', screen: 'feed' },
  { id: 4, title: 'The day defaults to Today', kind: 'Usability', ref: 'Heuristic finding H2', problem: 'A resident reporting last night\'s incident the next morning can keep "Today" and submit the wrong date.', tryIt: 'Open the report form. Today is already selected.', fix: 'The day must be chosen before continuing, and the review screen shows the full day and time.', screen: 'form' },
  { id: 5, title: 'A dropped connection loses the report', kind: 'Connectivity', ref: 'UR05 · CR04', problem: 'If the network drops while sending, the report is lost and the resident must type it again.', tryIt: 'Set Network to Offline, fill in the form and send.', fix: 'The report is saved on the phone as "Not sent yet" and sends once, automatically, when the connection returns. Retrying never creates a duplicate.', screen: 'form' },
  { id: 6, title: 'No duplicate check', kind: 'Usability', ref: 'FR15', problem: 'The same water cut at Highpoint is posted again and again as separate reports.', tryIt: 'Report a water problem at Highpoint and look at the feed.', fix: 'A duplicate prompt offers to add your confirmation to the existing report instead.', screen: 'feed' },
  { id: 7, title: 'Small buttons and faint text', kind: 'Accessibility', ref: 'Accessibility audit', problem: 'Filter chips and the close button are about 28–36 px, below the 44 px target, and small grey text is only 4.4 : 1 contrast.', tryIt: 'Look at the filter chips and the grey time text on the cards.', fix: 'Touch targets raised to 44 px and small text darkened to 7.1 : 1.', screen: 'feed' },
  { id: 8, title: 'The filter panel traps keyboard users', kind: 'Accessibility', ref: 'Heuristic finding H3', problem: 'The filter panel cannot be closed with the Escape key, and keyboard focus stays behind it.', tryIt: 'Open Filters, then press Escape. Nothing happens.', fix: 'Escape closes every panel and focus moves to the panel\'s close button.', screen: 'filter' },
  { id: 9, title: 'Gate B is missing', kind: 'Usability', ref: 'Heuristic finding H4', problem: 'Residents living near Gate B cannot find their area in the filter or in the report form.', tryIt: 'Open the area list in the form or in Filters.', fix: '"Near Gate B" was added to the area list and the map.', screen: 'form' },
  { id: 10, title: 'No emergency guidance', kind: 'Safety', ref: 'FR18', problem: 'A mugging happening right now is posted like any other report, with no prompt to call for help.', tryIt: 'Choose Safety incident in the form. Nothing asks whether it is happening now.', fix: 'Safety reports first ask "Is this happening right now?" and show 999 / 112 and campus security if so.', screen: 'form' },
];

function Card({ p, mark }: { p: Post; mark?: number }) {
  const body = <CardBody p={p} />;
  return <li>{mark ? <Mark id={mark}>{body}</Mark> : body}</li>;
}

function CardBody({ p }: { p: Post }) {
  const Icon = p.kind === 'safety' ? ShieldAlert : Droplets;
  return (
    <div className="flex gap-3 rounded-xl bg-white p-3 ring-1 ring-slate-200">
      <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${p.kind === 'safety' ? 'bg-rose-50 text-rose-700' : 'bg-sky-50 text-sky-700'}`}>
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-bold text-navy-900">
          {p.title} · {p.area}
        </p>
        <p className="text-[11px] text-slate-500">
          Happened {p.happened} · Posted {p.posted}
        </p>
        {p.verified && (
          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">
            <BadgeCheck className="h-3 w-3" aria-hidden /> Verified
          </span>
        )}
      </div>
    </div>
  );
}

function FilterSheet({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-0 z-30 flex items-end bg-navy-950/60">
      <Mark id={8} className="w-full rounded-t-3xl">
        <div className="w-full rounded-t-3xl bg-white p-4">
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-bold">Filters</p>
            <button type="button" aria-label="Close" onClick={onClose} className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100">
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
          <p className="mt-3 text-xs font-semibold text-slate-500">Area</p>
          <Mark id={9} className="mt-1">
            <div className="flex flex-wrap gap-1">
              {AREAS.map((a) => (
                <span key={a} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] text-slate-600">
                  {a}
                </span>
              ))}
            </div>
          </Mark>
          <p className="mt-3 text-xs font-semibold text-slate-500">Category</p>
          <div className="mt-1 flex gap-1">
            {['All', 'Safety', 'Services'].map((c) => (
              <span key={c} className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] text-slate-600">
                {c}
              </span>
            ))}
          </div>
        </div>
      </Mark>
    </div>
  );
}

function PhoneApp({
  screen,
  go,
  online,
  setFilterOpen,
}: {
  screen: Screen;
  go: (s: Screen) => void;
  online: boolean;
  setFilterOpen: (v: boolean) => void;
}) {
  const [posts, setPosts] = useState<Post[]>(SEED);
  const [chip, setChip] = useState('Latest');
  const [kind, setKind] = useState<Kind>('safety');
  const [desc, setDesc] = useState('');
  const [day, setDay] = useState('Today');
  const [time, setTime] = useState('');
  const [area, setArea] = useState(AREAS[0]);
  const [error, setError] = useState('');
  const [ref, setRef] = useState(400);

  // Deliberately no Escape handling on the filter panel (issue 8).
  useEffect(() => {
    setError('');
  }, [screen]);

  const send = () => {
    if (!online) {
      setError('Failed to send. Please try again.');
      setDesc('');
      setTime('');
      return;
    }
    const title = desc.trim() || (kind === 'safety' ? 'Safety incident' : 'Water problem');
    setPosts((p) => [
      { id: `n${ref}`, kind, title, area, happened: `${day === 'Today' ? 'Sun' : 'Sat'} ${time || '10:00'}`, posted: 'Sun 10:00', verified: false },
      ...p,
    ]);
    setRef((r) => r + 1);
    setDesc('');
    setTime('');
    go('done');
  };

  const header = (
    <div className="flex shrink-0 items-center justify-between bg-navy-900 px-4 py-2.5 text-white">
      <span className="font-display text-base font-bold">FixMyHood</span>
      <button type="button" onClick={() => setFilterOpen(true)} className="flex h-8 items-center gap-1 rounded-full bg-white/10 px-2.5 text-xs font-semibold">
        <Filter className="h-3.5 w-3.5" aria-hidden /> Filters
      </button>
    </div>
  );

  if (screen === 'feed') {
    return (
      <>
        {header}
        <Mark id={7} className="shrink-0 rounded-none">
          <div className="flex gap-1 overflow-x-auto bg-white px-3 py-2 no-scrollbar">
            {['Latest', 'Nearby', 'Safety', 'Services'].map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setChip(c)}
                className={`h-7 shrink-0 rounded-full px-2.5 text-[11px] font-semibold ${chip === c ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-500'}`}
              >
                {c}
              </button>
            ))}
          </div>
        </Mark>
        <Mark id={1} className="mx-3 mt-1 shrink-0">
          <p className="rounded-lg bg-mist px-3 py-1.5 text-[11px] text-slate-500">Newest first · all of Juja</p>
        </Mark>
        <div className="relative flex-1 overflow-y-auto bg-mist p-3 no-scrollbar">
          <ul className="space-y-2">
            {posts.map((p) => {
              const dup = p.id === 'r2' || (p.id.startsWith('n') && p.kind === 'service' && p.area === 'Highpoint');
              const mark = p.id === 'r1' ? 3 : p.id === 'r7' ? 2 : dup ? 6 : undefined;
              return <Card key={p.id} p={p} mark={mark} />;
            })}
          </ul>
          <div className="h-16" />
        </div>
        <button
          type="button"
          onClick={() => go('form')}
          className="absolute bottom-6 right-6 z-20 flex h-12 items-center gap-1 rounded-full bg-accent-600 px-4 text-sm font-bold text-white shadow-lift"
        >
          <Plus className="h-4 w-4" aria-hidden /> Report
        </button>
      </>
    );
  }

  if (screen === 'form') {
    return (
      <>
        {header}
        <div className="flex-1 space-y-3 overflow-y-auto bg-white p-4 no-scrollbar">
          <h2 className="font-display text-lg font-bold">New report</h2>
          {error && (
            <Mark id={5}>
              <p className="flex items-center gap-2 rounded-lg bg-red-50 p-2.5 text-xs font-semibold text-red-700" role="alert">
                <TriangleAlert className="h-4 w-4" aria-hidden /> {error} Your text was not saved.
              </p>
            </Mark>
          )}
          <div>
            <p className="text-xs font-semibold text-slate-600">Category</p>
            <Mark id={10} className="mt-1">
              <div className="grid grid-cols-2 gap-2">
                {[
                  ['safety', 'Safety incident'],
                  ['service', 'Water or service problem'],
                ].map(([k, l]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setKind(k as Kind)}
                    className={`h-10 rounded-lg text-xs font-semibold ring-1 ${kind === k ? 'bg-accent-50 text-navy-900 ring-accent-600' : 'ring-slate-300'}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </Mark>
          </div>
          <label className="block text-xs font-semibold text-slate-600">
            Description
            <textarea rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm" placeholder="What happened?" />
          </label>
          <Mark id={4}>
            <p className="text-xs font-semibold text-slate-600">When did it happen?</p>
            <div className="mt-1 flex gap-1">
              {['Today', 'Yesterday'].map((d) => (
                <button key={d} type="button" onClick={() => setDay(d)} className={`h-7 rounded-full px-3 text-[11px] font-semibold ${day === d ? 'bg-navy-900 text-white' : 'bg-slate-100 text-slate-600'}`}>
                  {d}
                </button>
              ))}
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="ml-auto h-7 rounded-lg border border-slate-300 px-2 text-xs" aria-label="Time" />
            </div>
          </Mark>
          <Mark id={9}>
            <label className="block text-xs font-semibold text-slate-600">
              Area
              <select value={area} onChange={(e) => setArea(e.target.value)} className="mt-1 h-9 w-full rounded-lg border border-slate-300 px-2 text-sm">
                {AREAS.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>
            </label>
          </Mark>
          <p className="text-[11px] text-slate-500">Reports are anonymous.</p>
        </div>
        <div className="flex shrink-0 gap-2 border-t border-slate-200 p-3">
          <button type="button" onClick={() => go('feed')} className="h-10 flex-1 rounded-xl bg-slate-100 text-sm font-semibold">
            Cancel
          </button>
          <button type="button" onClick={send} className="h-10 flex-1 rounded-xl bg-accent-600 text-sm font-semibold text-white">
            Send
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      {header}
      <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
        <CheckCircle2 className="h-12 w-12 text-emerald-500" aria-hidden />
        <p className="font-display text-2xl font-bold">Report sent</p>
        <p className="text-sm text-slate-600">Reference FMH-0{ref - 1}</p>
        <button type="button" onClick={() => go('feed')} className="mt-4 h-10 rounded-xl bg-accent-600 px-6 text-sm font-semibold text-white">
          Back to feed
        </button>
      </div>
    </>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('feed');
  const [online, setOnline] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [all, setAll] = useState(false);

  return (
    <>
      <TopNav current="/prototype-2/" />
      <PageHeader
        step="Prototype 2 of 3 · second design direction"
        title="Chronological Feed-First"
        summary="The app opens on a feed of report cards, newest first, with filters and a report form. It fixed several Prototype 1 problems, but residents lost the sense of where things were happening, and the issues below remained."
        verdict={{ tone: 'rejected', text: 'Not selected · 10 issues found' }}
        prev={{ href: '/prototype-1/', label: 'Prototype 1' }}
        next={{ href: '/prototype-3/', label: 'Next: Prototype 3 · Hybrid (final)' }}
      />
      <main className="container-page grid gap-10 py-10 lg:grid-cols-[400px_1fr] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <HighlightContext.Provider value={{ active, all }}>
            <Phone online={online} overlay={filterOpen ? <FilterSheet onClose={() => setFilterOpen(false)} /> : undefined}>
              <PhoneApp screen={screen} go={setScreen} online={online} setFilterOpen={setFilterOpen} />
            </Phone>
          </HighlightContext.Provider>
          <div className="card mt-4 flex items-center justify-between p-4">
            <span className="text-sm font-semibold text-navy-900">Network</span>
            <button
              type="button"
              role="switch"
              aria-checked={online}
              onClick={() => setOnline((v) => !v)}
              className={`rounded-full px-4 py-2 text-sm font-semibold ${online ? 'bg-accent-600 text-white' : 'bg-slate-200 text-slate-800'}`}
            >
              {online ? 'Online' : 'Offline'}
            </button>
          </div>
        </div>
        <div className="space-y-6">
          <ImprovementsPanel title="What Prototype 2 fixed from Prototype 1" items={IMPROVED} />
          <IssuesPanel
            issues={ISSUES}
            active={active}
            all={all}
            onToggleAll={() => setAll((v) => !v)}
            onSelect={(i) => {
              setAll(false);
              setActive((a) => (a === i.id ? null : i.id));
              if (i.screen === 'filter') {
                setScreen('feed');
                setFilterOpen(true);
              } else if (i.screen) {
                setFilterOpen(false);
                setScreen(i.screen as Screen);
              }
            }}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
