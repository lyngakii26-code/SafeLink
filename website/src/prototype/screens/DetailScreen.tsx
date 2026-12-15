import { Bell, BellRing, Flag, Info, Users } from 'lucide-react';
import { areaById, sourceLabel, statusMeta, subById } from '../data';
import { formatAt } from '../state';
import { AppHeader, Scroll, StatusChip, type ScreenProps } from '../ui';

export default function DetailScreen(props: ScreenProps) {
  const { state, dispatch, t } = props;
  const lang = state.sim.lang;
  const r = state.reports.find((x) => x.ref === state.selectedRef);
  if (!r) return null;
  const sub = subById(r.sub);
  const meta = statusMeta[r.status];
  const removed = r.status === 'restricted';

  return (
    <>
      <AppHeader {...props} onBack={() => dispatch({ type: 'back' })} title={t.detailTitle} />
      <Scroll className="bg-mist p-4">
        <article className="rounded-2xl bg-white p-4 ring-1 ring-slate-200">
          <p className="fs-xs font-semibold uppercase tracking-wide text-slate-600">
            {r.kind === 'safety' ? t.safety : t.service} · <span className="font-mono">{r.ref}</span>
          </p>
          <h3 className="mt-1 font-sans fs-lg font-bold text-navy-900">
            {sub.label[lang]} · {areaById(r.area).label[lang]}
          </h3>
          <div className="mt-2">
            <StatusChip status={r.status} lang={lang} />
          </div>
          {!removed && (
            <p className={`mt-3 fs-sm leading-relaxed ${r.piiPending ? 'italic text-slate-600' : 'text-slate-800'}`}>
              {r.piiPending ? t.pendingReview : r.description}
            </p>
          )}
          <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 fs-xs">
            <div>
              <dt className="text-slate-600">{r.kind === 'safety' ? t.happenedAt : t.startedAt}</dt>
              <dd className="font-semibold text-navy-900">{formatAt(r.eventAt, lang)}</dd>
            </div>
            <div>
              <dt className="text-slate-600">{t.submittedAt}</dt>
              <dd className="font-semibold text-navy-900">{formatAt(r.submittedAt, lang)}</dd>
            </div>
            <div>
              <dt className="text-slate-600">{t.sourceLbl}</dt>
              <dd className="font-semibold text-navy-900">{sourceLabel[r.source][lang]}</dd>
            </div>
            <div>
              <dt className="text-slate-600">{t.location}</dt>
              <dd className="font-semibold text-navy-900">{areaById(r.area).label[lang]}</dd>
            </div>
          </dl>
          <p className="mt-3 flex items-center gap-1.5 fs-xs font-semibold text-navy-900">
            <Users className="h-3.5 w-3.5" aria-hidden /> {t.confirmations(r.confirmations)}
          </p>
          {r.officialSource && <p className="mt-1 fs-xs font-semibold text-amber-900">{t.byOfficial(r.officialSource)}</p>}
        </article>

        <div className="mt-3 rounded-2xl bg-accent-50 p-3">
          <p className="flex items-center gap-1.5 fs-xs font-bold uppercase tracking-wide text-accent-800">
            <Info className="h-3.5 w-3.5" aria-hidden /> {t.whatThisMeans}
          </p>
          <p className="mt-1 fs-sm text-navy-900">{meta.explain[lang]}</p>
        </div>

        {!removed && (
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-pressed={r.following}
              onClick={() => dispatch({ type: 'follow', ref: r.ref })}
              className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl fs-sm font-semibold ring-1 ${
                r.following ? 'bg-navy-900 text-white ring-navy-900' : 'bg-white text-navy-900 ring-slate-300'
              }`}
            >
              {r.following ? <BellRing className="h-4 w-4" aria-hidden /> : <Bell className="h-4 w-4" aria-hidden />}
              {r.following ? t.unfollow : t.follow}
            </button>
            <button
              type="button"
              onClick={() => dispatch({ type: 'overlay', overlay: 'flag' })}
              className="flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-white fs-sm font-semibold text-navy-900 ring-1 ring-slate-300"
            >
              <Flag className="h-4 w-4" aria-hidden /> {r.flags.length ? `${t.flagged} (${r.flags.length})` : t.flag}
            </button>
          </div>
        )}

        <h4 className="mt-5 px-1 font-sans fs-sm font-semibold uppercase tracking-wide text-slate-600">{t.history}</h4>
        <ol className="mt-2 space-y-2">
          {r.history.map((h, i) => (
            <li key={i} className="flex gap-3 rounded-xl bg-white p-3 ring-1 ring-slate-200">
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-accent-600" aria-hidden />
              <div>
                <p className="fs-sm font-semibold text-navy-900">{statusMeta[h.status].label[lang]}</p>
                <p className="fs-xs text-slate-600">
                  {formatAt(h.at, lang)} · {h.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Scroll>
    </>
  );
}
