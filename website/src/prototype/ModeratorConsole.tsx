import type { Dispatch } from 'react';
import { AlertTriangle, Copy, EyeOff, Flag, Users } from 'lucide-react';
import { areaById, officialSources, statusMeta, subById } from './data';
import { formatAt, moderationQueue, type Action, type Report, type State } from './state';

function reasons(r: Report): { icon: typeof Flag; text: string }[] {
  const out = [];
  if (r.piiPending) out.push({ icon: EyeOff, text: r.voice ? 'Voice note to summarise' : 'Possible identifying details' });
  if (r.flags.length) out.push({ icon: Flag, text: `Flagged: ${r.flags.join(', ')}` });
  if (r.possibleDuplicateOf) out.push({ icon: Copy, text: `Possible duplicate of ${r.possibleDuplicateOf}` });
  return out;
}

const btn = 'whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition';

export default function ModeratorConsole({ state, dispatch }: { state: State; dispatch: Dispatch<Action> }) {
  const queue = moderationQueue(state).sort((a, b) => reasons(b).length - reasons(a).length || b.submittedAt - a.submittedAt);

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-navy-900 px-5 py-4 text-white">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-accent-300">Moderator console · restricted</p>
          <h3 className="font-display text-lg font-bold text-white">Pending, flagged and possible duplicate reports</h3>
        </div>
        <p className="text-xs text-slate-300">Simulated time: {formatAt(state.sim.now, 'en')}</p>
      </div>
      <p className="border-b border-slate-200 bg-amber-50 px-5 py-2.5 text-xs text-amber-900">
        Approving a report confirms it meets the privacy and content rules. It does not confirm that the event happened.
      </p>
      <ul className="divide-y divide-slate-100">
        {queue.map((r) => {
          const sub = subById(r.sub);
          const rs = reasons(r);
          return (
            <li key={r.ref} className={`grid gap-4 px-5 py-4 lg:grid-cols-[1.4fr_1fr_auto] ${r.mine ? 'bg-accent-50/50' : ''}`}>
              <div className="min-w-0">
                <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-navy-900">
                  <sub.icon className="h-4 w-4" aria-hidden /> {sub.label.en} · {areaById(r.area).label.en}
                  <span className="font-mono text-xs text-slate-600">{r.ref}</span>
                  {r.mine && <span className="rounded bg-accent-600 px-1.5 text-[10px] font-bold text-white">NEW</span>}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Happened/started {formatAt(r.eventAt, 'en')} · submitted {formatAt(r.submittedAt, 'en')}
                </p>
                {(r.rawDescription || r.voice) && r.piiPending ? (
                  <p className="mt-2 rounded-lg bg-mist p-2 text-xs text-slate-700">
                    <span className="font-semibold text-navy-900">Restricted original: </span>
                    {r.rawDescription ?? '[voice note 0:12]'}
                  </p>
                ) : (
                  <p className="mt-2 text-xs text-slate-700">{r.description}</p>
                )}
                <ul className="mt-2 flex flex-wrap gap-1.5">
                  {rs.map((x) => (
                    <li key={x.text} className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                      <x.icon className="h-3 w-3" aria-hidden /> {x.text}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-xs">
                <p className="font-semibold text-navy-900">{statusMeta[r.status].label.en}</p>
                <p className="mt-1 inline-flex items-center gap-1 text-slate-600">
                  <Users className="h-3 w-3" aria-hidden /> {r.confirmations} resident report{r.confirmations === 1 ? '' : 's'}
                </p>
                {r.officialSource && <p className="mt-1 text-amber-900">Source: {r.officialSource}</p>}
              </div>
              <div className="flex flex-wrap content-start gap-2 lg:max-w-[260px] lg:justify-end">
                {r.piiPending && (
                  <button type="button" onClick={() => dispatch({ type: 'modApprove', ref: r.ref })} className={`${btn} bg-navy-900 text-white hover:bg-accent-700`}>
                    Remove details and approve
                  </button>
                )}
                {r.possibleDuplicateOf && (
                  <button type="button" onClick={() => dispatch({ type: 'modMerge', ref: r.ref })} className={`${btn} bg-navy-900 text-white hover:bg-accent-700`}>
                    Merge into {r.possibleDuplicateOf}
                  </button>
                )}
                {r.flags.length > 0 && (
                  <button type="button" onClick={() => dispatch({ type: 'modClearFlags', ref: r.ref })} className={`${btn} border border-slate-300 text-navy-900 hover:border-navy-900`}>
                    Dismiss flags
                  </button>
                )}
                {r.status !== 'confirmed' && r.status !== 'resolved' && (
                  <button
                    type="button"
                    onClick={() => dispatch({ type: 'modConfirm', ref: r.ref, source: r.kind === 'service' ? officialSources[1] : officialSources[3] })}
                    className={`${btn} border border-slate-300 text-navy-900 hover:border-navy-900`}
                  >
                    Record official confirmation
                  </button>
                )}
                {r.status !== 'resolved' && (
                  <button type="button" onClick={() => dispatch({ type: 'modResolve', ref: r.ref })} className={`${btn} border border-slate-300 text-navy-900 hover:border-navy-900`}>
                    Mark resolved
                  </button>
                )}
                <button type="button" onClick={() => dispatch({ type: 'modRestrict', ref: r.ref })} className={`${btn} border border-red-300 text-red-800 hover:border-red-700`}>
                  <AlertTriangle className="mr-1 inline h-3 w-3" aria-hidden />
                  Remove
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
