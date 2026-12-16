import { ArrowRight, CheckCircle2, ListIcon, Map as MapIcon, TriangleAlert, LayoutDashboard } from 'lucide-react';
import { Footer, TopNav } from '../shared';

const STAGES = [
  {
    n: 1,
    href: '/prototype-1/',
    icon: MapIcon,
    name: 'Map-First',
    verdict: 'Not selected',
    issues: 8,
    summary: 'Opens on a map with a pin for every report. Strong geographical awareness, but pins piled up, the map was the only way in, and exact locations and names were public.',
    tone: 'rejected' as const,
  },
  {
    n: 2,
    href: '/prototype-2/',
    icon: ListIcon,
    name: 'Feed-First',
    verdict: 'Not selected',
    issues: 10,
    summary: 'Opens on a feed of readable cards. Fixed five Prototype 1 problems, but lost the sense of where, buried safety reports under water updates, and lost reports when the network dropped.',
    tone: 'rejected' as const,
  },
  {
    n: 3,
    href: '/prototype-3/',
    icon: LayoutDashboard,
    name: 'Hybrid Map + Feed',
    verdict: 'Selected',
    issues: 0,
    summary: 'A compact map preview with readable cards, low-data mode, privacy by default, clear status labels, offline drafts and a moderator console. Every earlier issue is fixed.',
    tone: 'selected' as const,
  },
];

export default function App() {
  return (
    <>
      <TopNav current="/" />
      <section className="bg-navy-900">
        <div className="container-page py-14">
          <p className="eyebrow text-accent-300">FixMyHood · design journey</p>
          <h1 className="mt-2 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">From the first design to the final prototype</h1>
          <p className="mt-4 max-w-3xl text-lg text-slate-300">
            Three interactive prototypes show how FixMyHood evolved. Each earlier prototype lists the issues we found, outlined on the phone so you can
            see them, and Prototype 3 shows where every one was fixed.
          </p>
        </div>
      </section>
      <main className="container-page py-12">
        <ol className="grid gap-6 lg:grid-cols-3">
          {STAGES.map((s, i) => (
            <li key={s.n} className="relative">
              <a href={s.href} className={`card card-hover group flex h-full flex-col p-7 ${s.tone === 'selected' ? 'ring-2 ring-accent-600' : ''}`}>
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white">
                    <s.icon className="h-6 w-6" aria-hidden />
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                      s.tone === 'selected' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {s.tone === 'selected' ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> : <TriangleAlert className="h-3.5 w-3.5" aria-hidden />}
                    {s.verdict}
                  </span>
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-wider text-accent-700">Prototype {s.n}</p>
                <h2 className="mt-1 text-2xl font-bold">{s.name}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">{s.summary}</p>
                <p className="mt-5 text-sm font-semibold text-navy-900">
                  {s.issues > 0 ? `${s.issues} issues found` : '18 earlier issues fixed'}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-700 group-hover:text-accent-900">
                  Open Prototype {s.n} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
                </span>
              </a>
              {i < STAGES.length - 1 && (
                <span className="absolute -right-5 top-1/2 z-10 hidden h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-accent-600 text-white shadow lg:flex" aria-hidden>
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </li>
          ))}
        </ol>

        <section className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            ['How to use these prototypes', 'Open a prototype, use the phone like a resident would, then select an issue on the right. The phone jumps to the right screen and outlines the problem in red.'],
            ['What the numbers mean', 'Prototype 1 had 8 issues. Prototype 2 fixed 5 of them and still had 10 of its own. Prototype 3 fixes all 18.'],
            ['Where the final design lives', 'Prototype 3 is the same prototype that runs on the SafeLink website, at /work/fixmyhood/prototype.'],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-mist p-6">
              <h3 className="font-bold">{t}</h3>
              <p className="mt-2 text-sm text-slate-700">{d}</p>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}
