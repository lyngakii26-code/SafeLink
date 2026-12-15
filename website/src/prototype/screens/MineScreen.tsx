import { AppHeader, ReportCard, Scroll, type ScreenProps } from '../ui';

export default function MineScreen(props: ScreenProps) {
  const { state, dispatch, t } = props;
  const list = state.reports.filter((r) => r.mine || r.following);
  return (
    <>
      <AppHeader {...props} onBack={() => dispatch({ type: 'go', screen: 'home' })} title={t.mineTitle} />
      <Scroll className="bg-mist p-4">
        {list.length === 0 && <p className="py-10 text-center fs-sm text-slate-600">{t.mineEmpty}</p>}
        <div className="space-y-3">
          {list.map((r) => (
            <section key={r.ref} aria-label={r.ref}>
              <p className="px-1 pb-1 fs-xs font-semibold text-slate-600">{r.mine ? t.mine : t.followedLbl}</p>
              <ul>
                <ReportCard r={r} props={props} />
              </ul>
            </section>
          ))}
        </div>
      </Scroll>
    </>
  );
}
