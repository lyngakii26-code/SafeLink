import type { ReactNode } from 'react';

function Shell({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="mx-auto w-[210px] rounded-[1.8rem] bg-navy-950 p-2 shadow-lift" role="img" aria-label={label}>
      <div className="flex h-[400px] flex-col overflow-hidden rounded-[1.4rem] bg-white text-[9px]">
        <div className="flex h-5 shrink-0 items-center justify-between bg-navy-900 px-3 text-[7px] text-white">
          <span>10:00</span>
          <span>EN | SW</span>
        </div>
        {children}
      </div>
    </div>
  );
}

const Card = ({ title, meta, tone }: { title: string; meta: string; tone: 'safety' | 'service' }) => (
  <div className="rounded-lg bg-white p-1.5 ring-1 ring-slate-200">
    <p className={`text-[6px] font-bold uppercase ${tone === 'safety' ? 'text-rose-700' : 'text-sky-700'}`}>{tone === 'safety' ? 'Community safety' : 'Service disruption'}</p>
    <p className="text-[8px] font-bold text-navy-900">{title}</p>
    <p className="text-[7px] text-slate-600">{meta}</p>
  </div>
);

const MiniMap = ({ h }: { h: string }) => (
  <div className={`relative ${h} overflow-hidden bg-[#e8eef5]`}>
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <path d="M0 140 L200 100" stroke="#fff" strokeWidth="12" />
      <path d="M90 0 V200" stroke="#fff" strokeWidth="7" />
      <circle cx="70" cy="70" r="26" fill="#fecdd3" opacity="0.8" />
      <circle cx="140" cy="90" r="22" fill="#bae6fd" opacity="0.8" />
      <circle cx="110" cy="160" r="18" fill="#fed7aa" opacity="0.8" />
    </svg>
    <span className="absolute left-[22%] top-[28%] rounded bg-white px-1 text-[6px] font-bold">Gachororo ▲2</span>
    <span className="absolute left-[60%] top-[40%] rounded bg-white px-1 text-[6px] font-bold">Highpoint ●6</span>
    <span className="absolute left-[44%] top-[74%] rounded bg-white px-1 text-[6px] font-bold">Gate C ▲1</span>
  </div>
);

export function MapMockup() {
  return (
    <Shell label="Map-First wireframe: a full-screen map with generalised zones and a report card at the bottom">
      <div className="bg-navy-900 px-3 pb-1.5 text-[9px] font-bold text-white">Juja · Gate C & Container</div>
      <div className="flex gap-1 bg-white px-2 py-1 text-[6px]">
        {['All', 'Safety', 'Services', 'Last 24 h'].map((f) => (
          <span key={f} className="rounded-full bg-mist px-1.5 py-0.5">{f}</span>
        ))}
      </div>
      <MiniMap h="flex-1" />
      <div className="space-y-1 bg-mist p-2">
        <Card title="Mugging · Gachororo" meta="Happened Sat 23:38 · Reported Sun 08:05" tone="safety" />
        <div className="rounded-lg bg-accent-600 py-1.5 text-center text-[8px] font-bold text-white">+ Report a concern</div>
      </div>
    </Shell>
  );
}

export function FeedMockup() {
  return (
    <Shell label="Feed-First wireframe: a chronological list of report cards with filters">
      <div className="bg-navy-900 px-3 pb-1.5 text-[9px] font-bold text-white">Latest reports</div>
      <div className="flex gap-1 bg-white px-2 py-1 text-[6px]">
        {['All areas', 'Safety', 'Services', '7 days'].map((f) => (
          <span key={f} className="rounded-full bg-mist px-1.5 py-0.5">{f}</span>
        ))}
      </div>
      <div className="flex-1 space-y-1.5 overflow-hidden bg-mist p-2">
        <Card title="Water shortage · Highpoint" meta="Started Sat 06:00 · 6 residents" tone="service" />
        <Card title="Mugging · Gachororo" meta="Happened Sat 23:38 · Unverified" tone="safety" />
        <Card title="Unlit route · Gate C" meta="Happened Fri 21:00 · Corroborated" tone="safety" />
        <Card title="Power cut · Juja South" meta="Resolved · Kenya Power" tone="service" />
        <Card title="Open drain · Container" meta="Happened Sun 07:30" tone="safety" />
      </div>
      <div className="bg-white p-2">
        <div className="rounded-lg bg-accent-600 py-1.5 text-center text-[8px] font-bold text-white">+ Report a concern</div>
      </div>
    </Shell>
  );
}

export function HybridMockup() {
  return (
    <Shell label="Hybrid wireframe: a compact map preview, category shortcuts, recent cards, report button and emergency link">
      <div className="flex items-center justify-between bg-navy-900 px-3 pb-1.5 text-[9px] font-bold text-white">
        <span>FixMyHood · Juja</span>
      </div>
      <div className="bg-red-700 py-0.5 text-center text-[6px] font-semibold text-white">In danger now? Call 999 / 112</div>
      <div className="flex justify-end gap-1 bg-mist px-2 pt-1.5 text-[6px]">
        <span className="rounded-full bg-navy-900 px-1.5 py-0.5 text-white">Map + list</span>
        <span className="rounded-full bg-white px-1.5 py-0.5">Low-data list</span>
      </div>
      <div className="bg-mist px-2 pt-1.5">
        <div className="overflow-hidden rounded-lg">
          <MiniMap h="h-24" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-1 bg-mist px-2 pt-1.5 text-[7px] font-bold">
        <span className="rounded-md bg-white p-1 text-rose-700">▲ Community safety</span>
        <span className="rounded-md bg-white p-1 text-sky-700">● Service disruptions</span>
      </div>
      <div className="flex-1 space-y-1 overflow-hidden bg-mist p-2">
        <Card title="Mugging · Gachororo" meta="Happened Sat 23:38 · Unverified" tone="safety" />
        <Card title="Water shortage · Highpoint" meta="Started Sat 06:00 · Corroborated" tone="service" />
      </div>
      <div className="bg-white p-2">
        <div className="rounded-lg bg-accent-600 py-1.5 text-center text-[8px] font-bold text-white">+ Report a concern</div>
      </div>
    </Shell>
  );
}

export const altMockups = { map: MapMockup, feed: FeedMockup, hybrid: HybridMockup };
