import { useEffect, useRef, type Dispatch, type ReactNode } from 'react';
import { Bell, CheckCircle2, MessageSquare, Phone, TriangleAlert, X } from 'lucide-react';
import { dictionaries } from './i18n';
import { emergencyContacts, statusMeta, type Status } from './data';
import type { Action, State } from './state';
import { BigButton, PhoneFrame, type ScreenProps } from './ui';
import HomeScreen from './screens/HomeScreen';
import DiscoverScreen from './screens/DiscoverScreen';
import ReportScreen from './screens/ReportScreen';
import ConfirmScreen from './screens/ConfirmScreen';
import OfflineScreen from './screens/OfflineScreen';
import DetailScreen from './screens/DetailScreen';
import MineScreen from './screens/MineScreen';

function toastText(raw: string, props: ScreenProps) {
  const { t, state } = props;
  if (raw === '__stillOffline') return t.stillOffline;
  if (raw === '__flagThanks') return t.flagThanks;
  if (raw.startsWith('__outboxSent:')) return t.outboxSent(raw.split(':')[1]);
  if (raw.startsWith('__status:')) {
    const [, ref, status] = raw.split(':');
    return t.notifyStatus(ref, statusMeta[status as Status].label[state.sim.lang]);
  }
  return raw;
}

function Sheet({ title, onClose, children, tone = 'default', t }: { title: string; onClose: () => void; children: ReactNode; tone?: 'default' | 'danger'; t: ScreenProps['t'] }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  // Heuristic finding H3: move focus into the panel and let Escape close it.
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  return (
    <div className="absolute inset-0 z-30 flex items-end bg-navy-950/60" role="dialog" aria-modal="true" aria-labelledby="fmh-sheet-title">
      <div className="max-h-[85%] w-full overflow-y-auto rounded-t-3xl bg-white p-5 shadow-lift">
        <div className="flex items-start justify-between gap-3">
          <h2 id="fmh-sheet-title" className={`font-display fs-xl font-bold ${tone === 'danger' ? 'text-red-800' : 'text-navy-900'}`}>
            {title}
          </h2>
          <button ref={closeRef} type="button" aria-label={t.close} onClick={onClose} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-accent-100">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function Overlays(props: ScreenProps) {
  const { state, dispatch, t } = props;
  const lang = state.sim.lang;
  const close = () => dispatch({ type: 'overlay', overlay: 'none' });

  if (state.overlay === 'emergency') {
    const inForm = state.screen === 'report';
    return (
      <Sheet title={t.emergencyTitle} onClose={close} tone="danger" t={t}>
        <p className="mt-2 fs-sm leading-relaxed text-slate-800">{t.emergencyBody}</p>
        <ul className="mt-4 space-y-2">
          {emergencyContacts.map((c) => (
            <li key={c.number}>
              <a href={c.number.startsWith('9') ? 'tel:999' : undefined} className="flex min-h-12 items-center gap-3 rounded-2xl bg-red-700 px-4 py-3 text-white hover:bg-red-800">
                <Phone className="h-5 w-5" aria-hidden />
                <span className="flex-1">
                  <span className="block fs-sm font-bold">
                    {t.call} {c.number}
                  </span>
                  <span className="block fs-xs text-red-100">{c.label[lang]}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        {inForm && (
          <BigButton
            variant="secondary"
            className="mt-3"
            onClick={() => {
              dispatch({ type: 'updateDraft', patch: { happeningNow: false } });
              close();
            }}
          >
            {t.continueReport}
          </BigButton>
        )}
      </Sheet>
    );
  }

  if (state.overlay === 'help') {
    return (
      <Sheet title={t.helpTitle} onClose={close} t={t}>
        <p className="mt-2 fs-sm text-slate-700">{t.helpBody}</p>
        <div className="mt-4 space-y-2">
          {state.helpSent ? (
            <p className="flex items-center gap-2 rounded-2xl bg-emerald-50 p-3 fs-sm font-semibold text-emerald-900" role="status">
              <CheckCircle2 className="h-5 w-5" aria-hidden /> {t.contactSent}
            </p>
          ) : (
            <BigButton onClick={() => dispatch({ type: 'sendHelp' })}>
              <MessageSquare className="h-[1.2em] w-[1.2em]" aria-hidden /> {t.contactMods}
            </BigButton>
          )}
          <BigButton variant="danger" onClick={() => dispatch({ type: 'overlay', overlay: 'emergency' })}>
            <Phone className="h-[1.2em] w-[1.2em]" aria-hidden /> {t.emergencyTitle}
          </BigButton>
        </div>
      </Sheet>
    );
  }

  if (state.overlay === 'flag' && state.selectedRef) {
    return (
      <Sheet title={t.flagTitle} onClose={close} t={t}>
        <div className="mt-3 space-y-2">
          {t.flagReasons.map((reason) => (
            <BigButton key={reason} variant="secondary" onClick={() => dispatch({ type: 'flag', ref: state.selectedRef!, reason })}>
              {reason}
            </BigButton>
          ))}
        </div>
      </Sheet>
    );
  }
  return null;
}

const screens = {
  home: HomeScreen,
  discover: DiscoverScreen,
  report: ReportScreen,
  confirm: ConfirmScreen,
  offline: OfflineScreen,
  detail: DetailScreen,
  mine: MineScreen,
};

export default function PhoneApp({ state, dispatch }: { state: State; dispatch: Dispatch<Action> }) {
  const t = dictionaries[state.sim.lang];
  const props: ScreenProps = { state, dispatch, t };
  const Screen = screens[state.screen];
  const toast = state.toast;

  const overlay = (
    <>
      <div className="pointer-events-none absolute inset-x-3 top-10 z-20" aria-live="assertive">
        {toast && (
          <div
            key={toast.id}
            className={`pointer-events-auto flex animate-fade-up items-start gap-2 rounded-2xl p-3 shadow-lift ring-1 ${
              toast.tone === 'warning'
                ? 'bg-amber-50 text-amber-900 ring-amber-300'
                : toast.tone === 'success'
                  ? 'bg-emerald-50 text-emerald-900 ring-emerald-200'
                  : 'bg-white text-navy-900 ring-slate-200'
            }`}
          >
            {toast.tone === 'warning' ? (
              <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            ) : toast.tone === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            ) : (
              <Bell className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden />
            )}
            <p className="flex-1 fs-sm font-semibold">{toastText(toast.text, props)}</p>
            <button type="button" aria-label={t.close} onClick={() => dispatch({ type: 'dismissToast' })} className="-m-1 flex h-7 w-7 items-center justify-center rounded-full hover:bg-black/5">
              <X className="h-3.5 w-3.5" aria-hidden />
            </button>
          </div>
        )}
      </div>
      <Overlays {...props} />
    </>
  );

  return (
    <PhoneFrame state={state} overlay={overlay}>
      <Screen {...props} />
    </PhoneFrame>
  );
}
