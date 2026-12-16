import { BellRing, CheckCircle2, Info } from 'lucide-react';
import { areaById, subById } from '../data';
import { formatAt } from '../state';
import { AppHeader, BigButton, Scroll, StatusChip, type ScreenProps } from '../ui';

export default function ConfirmScreen(props: ScreenProps) {
  const { state, dispatch, t } = props;
  const lang = state.sim.lang;
  const r = state.reports.find((x) => x.ref === state.lastRef);
  if (!r) return null;
  const isConfirm = state.lastAction === 'confirm';

  return (
    <>
      <AppHeader {...props} />
      <Scroll className="bg-mist p-4">
        <div className="flex flex-col items-center pt-3 text-center" role="status" aria-live="polite">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <CheckCircle2 className="h-11 w-11" aria-hidden />
          </span>
          <h2 className="mt-3 font-display fs-2xl font-bold text-navy-900">{isConfirm ? t.confirmedTitle : t.sentTitle}</h2>
          {isConfirm && <p className="mt-1 fs-sm text-slate-700">{t.confirmedBody(r.confirmations)}</p>}
        </div>

        <dl className="mt-5 divide-y divide-slate-100 rounded-2xl bg-white px-4 shadow-card ring-1 ring-slate-200 fs-sm">
          <div className="flex justify-between gap-3 py-3">
            <dt className="text-slate-600">{t.reference}</dt>
            <dd className="font-mono font-bold text-navy-900">{r.ref}</dd>
          </div>
          <div className="flex justify-between gap-3 py-3">
            <dt className="text-slate-600">{t.category}</dt>
            <dd className="text-right font-semibold text-navy-900">{subById(r.sub).label[lang]}</dd>
          </div>
          <div className="flex justify-between gap-3 py-3">
            <dt className="text-slate-600">{t.location}</dt>
            <dd className="text-right font-semibold text-navy-900">{areaById(r.area).label[lang]}</dd>
          </div>
          <div className="flex justify-between gap-3 py-3">
            <dt className="text-slate-600">{t.submittedAt}</dt>
            <dd className="font-semibold text-navy-900">{formatAt(r.submittedAt, lang)}</dd>
          </div>
          <div className="flex flex-col gap-1.5 py-3">
            <dt className="text-slate-600">{t.initialStatus}</dt>
            <dd>
              <StatusChip status={r.status} lang={lang} />
            </dd>
          </div>
        </dl>

        <p className="mt-3 flex gap-2 rounded-xl bg-white p-3 fs-xs text-slate-700 ring-1 ring-slate-200">
          <Info className="h-4 w-4 shrink-0 text-accent-700" aria-hidden /> {t.notOfficial}
        </p>
        <p className="mt-2 flex items-center gap-2 px-1 fs-xs text-slate-700">
          <BellRing className="h-4 w-4 text-accent-700" aria-hidden /> {t.following}
        </p>

        <div className="mt-5 space-y-2">
          <BigButton onClick={() => dispatch({ type: 'go', screen: 'detail', ref: r.ref })}>{t.viewReport}</BigButton>
          <BigButton variant="secondary" onClick={() => dispatch({ type: 'go', screen: 'home' })}>
            {t.done}
          </BigButton>
        </div>
      </Scroll>
    </>
  );
}
