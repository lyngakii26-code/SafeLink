import { CloudOff, Loader2, RefreshCw } from 'lucide-react';
import { areaById, subById } from '../data';
import { AppHeader, BigButton, Scroll, type ScreenProps } from '../ui';

export default function OfflineScreen(props: ScreenProps) {
  const { state, dispatch, t } = props;
  const lang = state.sim.lang;

  return (
    <>
      <AppHeader {...props} />
      <Scroll className="bg-mist p-4">
        <div className="flex flex-col items-center pt-3 text-center" role="alert">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-800">
            <CloudOff className="h-8 w-8" aria-hidden />
          </span>
          <h2 className="mt-3 font-display fs-2xl font-bold text-navy-900">{t.offlineTitle}</h2>
          <p className="mt-2 fs-sm leading-relaxed text-slate-700">{t.offlineBody}</p>
        </div>

        <ul className="mt-5 space-y-2">
          {state.outbox.map((o) => {
            const sub = subById(o.draft.sub!);
            return (
              <li key={o.draft.clientId} className="flex items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-slate-200">
                <sub.icon className="h-5 w-5 text-navy-900" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block truncate fs-sm font-semibold text-navy-900">{sub.label[lang]}</span>
                  <span className="block truncate fs-xs text-slate-600">{areaById(o.draft.area!).label[lang]}</span>
                </span>
                <span className="rounded-full bg-amber-100 px-2 py-0.5 fs-xs font-semibold text-amber-900">{t.outbox}</span>
              </li>
            );
          })}
        </ul>
        {!state.sim.online && (
          <p className="mt-3 flex items-center justify-center gap-2 fs-xs text-slate-600">
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> {t.stillOffline}
          </p>
        )}

        <div className="mt-5 space-y-2">
          <BigButton onClick={() => dispatch({ type: 'retry' })}>
            <RefreshCw className="h-[1.2em] w-[1.2em]" aria-hidden /> {t.tryAgain}
          </BigButton>
          <BigButton variant="secondary" onClick={() => dispatch({ type: 'go', screen: 'home' })}>
            {t.backHome}
          </BigButton>
        </div>
      </Scroll>
    </>
  );
}
