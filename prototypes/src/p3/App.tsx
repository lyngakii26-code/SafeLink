import { CheckCircle2, MousePointerClick } from 'lucide-react';
import FixMyHoodPrototype from '../../../website/src/prototype/FixMyHoodPrototype';
import { Footer, PageHeader, TopNav } from '../shared';

/* Prototype 3 · Hybrid. The same prototype that runs on the SafeLink website, imported without changes. */

interface Fix {
  from: string;
  issue: string;
  fix: string;
  tryIt: string;
}

const FIXES: Fix[] = [
  { from: 'P1 · 1', issue: 'Pins pile up around Gate C', fix: 'Generalised area zones with ▲ safety and ● service counts.', tryIt: 'Dashboard map preview, or Discovery → Map.' },
  { from: 'P1 · 2', issue: 'The map is the only way in', fix: 'Map/List toggle and a low-data list mode with every report.', tryIt: 'Tap "Low-data list" on the dashboard.' },
  { from: 'P1 · 3', issue: 'Heavy map download', fix: 'Small map preview; low-data mode removes the map entirely.', tryIt: 'Switch on "Low-data list mode" in Simulate conditions.' },
  { from: 'P1 · 4', issue: 'Colour is the only clue', fix: 'Status chips pair icons with words; zones use symbols and counts.', tryIt: 'Look at any report card or map zone.' },
  { from: 'P1 · 5', issue: 'Exact location made public', fix: 'General areas only, with a "What others will see" preview.', tryIt: 'Report a concern and reach step 3, Location and privacy.' },
  { from: 'P1 · 6', issue: "Reporter's name shown", fix: 'Identity private by default.', tryIt: 'Review screen: "Your identity: Private".' },
  { from: 'P1 · 7', issue: 'One unclear Time field', fix: 'Separate "Happened" and "Submitted" times on every card.', tryIt: 'Open any report.' },
  { from: 'P1 · 8', issue: '"Posted!" and nothing else', fix: 'Reference, submission time, status and a follow, with a note that receipt is not verification.', tryIt: 'Send a report.' },
  { from: 'P2 · 1', issue: 'No sense of where', fix: 'Map preview beside readable cards on the dashboard.', tryIt: 'Open the dashboard.' },
  { from: 'P2 · 2', issue: 'Water updates bury safety reports', fix: 'Category shortcuts and filters by category, area and time.', tryIt: 'Tap Community safety on the dashboard.' },
  { from: 'P2 · 3', issue: 'A vague "Verified" badge', fix: 'Six-stage lifecycle; corroborated needs 5 independent residents; confirmed needs a named official source.', tryIt: 'Open a report and read "What this status means".' },
  { from: 'P2 · 4', issue: 'The day defaults to Today (H2)', fix: 'The day must be chosen before continuing.', tryIt: 'In step 2, press Continue without choosing a day.' },
  { from: 'P2 · 5', issue: 'A dropped connection loses the report', fix: '"Not sent yet" draft that sends once, automatically, when back online.', tryIt: 'Set Network to Offline, send a report, then go Online.' },
  { from: 'P2 · 6', issue: 'No duplicate check', fix: 'Duplicate prompt to add your confirmation instead.', tryIt: 'Report a water shortage at Highpoint.' },
  { from: 'P2 · 7', issue: 'Small buttons and faint text', fix: '44 px touch targets; small text at 7.1 : 1 contrast.', tryIt: 'Look at the header buttons and filter chips.' },
  { from: 'P2 · 8', issue: 'Panels trap keyboard users (H3)', fix: 'Escape closes every panel and focus moves into it.', tryIt: 'Open Help (?) and press Escape.' },
  { from: 'P2 · 9', issue: 'Gate B missing (H4)', fix: '"Near Gate B" added to the area list and the map.', tryIt: 'Report a concern and reach the area list.' },
  { from: 'P2 · 10', issue: 'No emergency guidance', fix: '"Is this happening right now?" opens 999 / 112 and campus security.', tryIt: 'Report a safety concern and answer Yes.' },
];

export default function App() {
  return (
    <>
      <TopNav current="/prototype-3/" />
      <PageHeader
        step="Prototype 3 of 3 · final design"
        title="Hybrid Map + Feed Dashboard"
        summary="The selected design combines a compact neighbourhood map with readable report cards, a low-data list mode and a moderator console. This is the same prototype that runs on the SafeLink website. Every issue found in Prototypes 1 and 2 is fixed here."
        verdict={{ tone: 'selected', text: 'Selected · 18 earlier issues fixed' }}
        prev={{ href: '/prototype-2/', label: 'Prototype 2' }}
        next={{ href: '/', label: 'Back to the design journey' }}
      />
      <main className="container-page space-y-12 py-10">
        <FixMyHoodPrototype />

        <section className="card overflow-hidden">
          <div className="border-b border-slate-200 bg-mist px-5 py-4">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" aria-hidden /> Where each earlier issue is fixed
            </h2>
            <p className="text-sm text-slate-600">Use the prototype above to see each fix for yourself.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-300">
                <tr>
                  <th scope="col" className="px-4 py-3">From</th>
                  <th scope="col" className="px-4 py-3">Issue</th>
                  <th scope="col" className="px-4 py-3">How Prototype 3 fixes it</th>
                  <th scope="col" className="px-4 py-3">Where to see it</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FIXES.map((f) => (
                  <tr key={f.from}>
                    <td className="whitespace-nowrap px-4 py-3 align-top font-mono text-xs font-bold text-accent-800">{f.from}</td>
                    <td className="px-4 py-3 align-top font-medium text-navy-900">{f.issue}</td>
                    <td className="px-4 py-3 align-top text-slate-700">{f.fix}</td>
                    <td className="px-4 py-3 align-top text-slate-700">
                      <span className="inline-flex gap-1.5">
                        <MousePointerClick className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden />
                        {f.tryIt}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
