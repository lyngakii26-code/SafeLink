import { useEffect, useRef } from 'react';
import { Droplets, EyeOff, Eye, Info, LocateFixed, MapPin, Mic, Pencil, Send, ShieldAlert, TriangleAlert, Users } from 'lucide-react';
import { areaById, areas, sourceLabel, subs, subById, type SourceType } from '../data';
import { STEPS, eventMinutes, formatAt, type Step } from '../state';
import type { T } from '../i18n';
import { AppHeader, BigButton, FieldError, type ScreenProps } from '../ui';

const errText = (t: T, key?: string) => (key ? (t[key as keyof T] as string) : undefined);

function Progress({ step, t }: { step: Step; t: T }) {
  const n = STEPS.indexOf(step) + 1;
  return (
    <div className="shrink-0 border-b border-slate-200 bg-white px-4 py-2">
      <div className="flex justify-between fs-xs font-semibold text-slate-600">
        <span>{t.reportConcern}</span>
        <span>{t.stepOf(n, 4)}</span>
      </div>
      <div className="mt-1.5 h-1.5 rounded-full bg-slate-100" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={n} aria-label={t.stepOf(n, 4)}>
        <div className="h-full rounded-full bg-accent-600 transition-all" style={{ width: `${(n / 4) * 100}%` }} />
      </div>
    </div>
  );
}

function WhatStep({ state, dispatch, t }: ScreenProps) {
  const d = state.draft;
  const lang = state.sim.lang;
  return (
    <div className="space-y-4">
      <h3 className="font-display fs-xl font-bold text-navy-900">{t.whatKind}</h3>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={t.whatKind}>
        {[
          { k: 'safety' as const, icon: ShieldAlert, label: t.safety, hint: t.safetyHint },
          { k: 'service' as const, icon: Droplets, label: t.service, hint: t.serviceHint },
        ].map((o) => (
          <button
            key={o.k}
            type="button"
            role="radio"
            aria-checked={d.kind === o.k}
            onClick={() => dispatch({ type: 'updateDraft', patch: { kind: o.k, sub: undefined } })}
            className={`flex flex-col gap-1 rounded-2xl p-3 text-left ring-2 transition ${
              d.kind === o.k ? 'bg-accent-50 ring-accent-600' : 'bg-white ring-slate-200'
            }`}
          >
            <o.icon className="h-5 w-5 text-navy-900" aria-hidden />
            <span className="fs-sm font-bold text-navy-900">{o.label}</span>
            <span className="fs-xs text-slate-600">{o.hint}</span>
          </button>
        ))}
      </div>
      <div>
        <p className="fs-sm font-semibold text-navy-900">{t.chooseOne}</p>
        <div className="mt-2 space-y-2" role="radiogroup" aria-label={t.chooseOne} aria-describedby="err-sub">
          {subs
            .filter((s) => s.kind === d.kind)
            .map((s) => (
              <button
                key={s.id}
                type="button"
                role="radio"
                aria-checked={d.sub === s.id}
                onClick={() => dispatch({ type: 'updateDraft', patch: { sub: s.id } })}
                className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-left ring-2 transition ${
                  d.sub === s.id ? 'bg-accent-50 ring-accent-600' : 'bg-white ring-slate-200 hover:ring-slate-300'
                }`}
              >
                <s.icon className="h-5 w-5 text-navy-900" aria-hidden />
                <span className="fs-sm font-semibold text-navy-900">{s.label[lang]}</span>
              </button>
            ))}
        </div>
        <FieldError id="err-sub" msg={errText(t, d.errors.sub)} />
      </div>
    </div>
  );
}

function DetailsStep({ state, dispatch, t }: ScreenProps) {
  const d = state.draft;
  const lang = state.sim.lang;
  const safety = d.kind === 'safety';
  const up = (patch: Partial<typeof d>) => dispatch({ type: 'updateDraft', patch });
  return (
    <div className="space-y-5">
      {safety && (
        <fieldset>
          <legend className="fs-sm font-semibold text-navy-900">{t.happeningNow}</legend>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => up({ happeningNow: true })} className="min-h-11 rounded-xl bg-red-50 fs-sm font-semibold text-red-800 ring-1 ring-red-200">
              {t.yes}
            </button>
            <button
              type="button"
              aria-pressed={d.happeningNow === false}
              onClick={() => up({ happeningNow: false })}
              className={`min-h-11 rounded-xl fs-sm font-semibold ring-2 ${d.happeningNow === false ? 'bg-accent-50 text-navy-900 ring-accent-600' : 'bg-white text-navy-900 ring-slate-200'}`}
            >
              {t.no}
            </button>
          </div>
        </fieldset>
      )}

      <div>
        <label htmlFor="fmh-desc" className="fs-sm font-semibold text-navy-900">
          {safety ? t.describe : t.describeService}
        </label>
        <textarea
          id="fmh-desc"
          rows={3}
          maxLength={280}
          value={d.description}
          onChange={(e) => up({ description: e.target.value })}
          placeholder={t.descPlaceholder}
          aria-invalid={!!d.errors.description}
          aria-describedby="err-desc"
          className={`mt-1.5 w-full rounded-xl border p-3 fs-sm focus:outline-none focus:ring-2 focus:ring-accent-500 ${d.errors.description ? 'border-red-600' : 'border-slate-300'}`}
        />
        <button
          type="button"
          aria-pressed={d.voice}
          onClick={() => up({ voice: !d.voice })}
          className={`mt-1 flex min-h-10 items-center gap-2 rounded-xl px-3 fs-xs font-semibold ${d.voice ? 'bg-emerald-50 text-emerald-900' : 'bg-mist text-navy-900'}`}
        >
          <Mic className="h-4 w-4" aria-hidden /> {d.voice ? t.voiceAdded : t.voiceNote}
        </button>
        <FieldError id="err-desc" msg={errText(t, d.errors.description)} />
      </div>

      <fieldset aria-describedby="err-time">
        <legend className="fs-sm font-semibold text-navy-900">{safety ? t.whenHappened : t.whenStarted}</legend>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {[0, 1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              aria-pressed={d.eventDay === n}
              onClick={() => up({ eventDay: n })}
              className={`min-h-11 rounded-full px-3 fs-xs font-semibold ring-1 ${d.eventDay === n ? 'bg-navy-900 text-white ring-navy-900' : 'bg-white text-slate-700 ring-slate-300'}`}
            >
              {n === 0 ? t.today : n === 1 ? t.yesterday : t.daysAgo(n)}
            </button>
          ))}
        </div>
        <label htmlFor="fmh-time" className="mt-2 block fs-xs font-semibold text-slate-600">
          {t.time}
        </label>
        <input
          id="fmh-time"
          type="time"
          value={d.eventTime}
          onChange={(e) => up({ eventTime: e.target.value })}
          aria-invalid={!!d.errors.time}
          className={`mt-1 min-h-11 w-40 rounded-xl border px-3 fs-sm ${d.errors.time ? 'border-red-600' : 'border-slate-300'}`}
        />
        <FieldError id="err-time" msg={errText(t, d.errors.time)} />
        {!safety && (
          <label className="mt-3 flex items-center gap-2 fs-sm text-navy-900">
            <input type="checkbox" checked={d.ongoing} onChange={(e) => up({ ongoing: e.target.checked })} className="h-5 w-5 accent-accent-600" />
            {t.stillOngoing}
          </label>
        )}
      </fieldset>

      <fieldset>
        <legend className="fs-sm font-semibold text-navy-900">{t.source}</legend>
        <div className="mt-2 space-y-1.5">
          {(Object.keys(sourceLabel) as SourceType[]).map((s) => (
            <label key={s} className="flex min-h-10 items-center gap-2 rounded-xl bg-white px-3 fs-sm text-navy-900 ring-1 ring-slate-200">
              <input type="radio" name="fmh-source" checked={d.source === s} onChange={() => up({ source: s })} className="h-4 w-4 accent-accent-600" />
              {sourceLabel[s][lang]}
            </label>
          ))}
        </div>
      </fieldset>
    </div>
  );
}

function WhereStep({ state, dispatch, t }: ScreenProps) {
  const d = state.draft;
  const lang = state.sim.lang;
  return (
    <div className="space-y-4">
      <h3 className="font-display fs-xl font-bold text-navy-900">{t.whereTitle}</h3>
      <BigButton variant="secondary" onClick={() => dispatch({ type: 'useGps' })}>
        <LocateFixed className="h-[1.2em] w-[1.2em]" aria-hidden /> {t.useGps}
      </BigButton>
      {d.usedGps && d.area && <p className="rounded-xl bg-emerald-50 p-2.5 fs-xs text-emerald-900" role="status">{t.gpsFound(areaById(d.area).label[lang])}</p>}
      {!state.sim.gpsAvailable && (
        <p className="flex gap-2 rounded-xl bg-amber-50 p-2.5 fs-xs text-amber-900 ring-1 ring-amber-300" role="alert">
          <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden /> {t.gpsDenied}
        </p>
      )}
      <div>
        <p className="fs-sm font-semibold text-navy-900">{t.orPick}</p>
        <div className="mt-2 grid grid-cols-2 gap-2" role="radiogroup" aria-label={t.orPick} aria-describedby="err-area">
          {areas.map((a) => (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={d.area === a.id}
              onClick={() => dispatch({ type: 'updateDraft', patch: { area: a.id, usedGps: false } })}
              className={`flex min-h-11 items-center gap-1.5 rounded-xl px-2.5 text-left fs-xs font-semibold ring-2 ${
                d.area === a.id ? 'bg-accent-50 text-navy-900 ring-accent-600' : 'bg-white text-navy-900 ring-slate-200'
              }`}
            >
              <MapPin className="h-4 w-4 shrink-0 text-accent-700" aria-hidden /> {a.label[lang]}
            </button>
          ))}
        </div>
        <FieldError id="err-area" msg={errText(t, d.errors.area)} />
      </div>
      <div className="grid gap-2">
        <div className="rounded-xl bg-white p-3 ring-1 ring-slate-200">
          <p className="flex items-center gap-1.5 fs-xs font-bold uppercase tracking-wide text-slate-600">
            <Eye className="h-3.5 w-3.5" aria-hidden /> {t.publicPreview}
          </p>
          <p className="mt-1 fs-sm text-navy-900">
            {d.sub ? subById(d.sub).label[lang] : '…'} · {d.area ? areaById(d.area).label[lang] : '…'}
          </p>
        </div>
        <div className="rounded-xl bg-navy-900 p-3 text-white">
          <p className="flex items-center gap-1.5 fs-xs font-bold uppercase tracking-wide text-accent-300">
            <EyeOff className="h-3.5 w-3.5" aria-hidden /> {t.hiddenPreview}
          </p>
          <p className="mt-1 fs-xs text-slate-200">{t.hiddenItems}</p>
        </div>
      </div>
    </div>
  );
}

function ReviewStep({ state, dispatch, t }: ScreenProps) {
  const d = state.draft;
  const lang = state.sim.lang;
  const ev = eventMinutes(d, state.sim.now);
  const dup = d.duplicateRef ? state.reports.find((r) => r.ref === d.duplicateRef) : undefined;
  const rows: { label: string; value: string; step: Step }[] = [
    { label: t.category, value: `${d.kind === 'safety' ? t.safety : t.service} · ${d.sub ? subById(d.sub).label[lang] : ''}`, step: 'what' },
    { label: t.description, value: d.voice ? `${t.voiceAdded}${d.description ? ` + “${d.description}”` : ''}` : d.description, step: 'details' },
    {
      label: d.kind === 'safety' ? t.happenedAt : t.startedAt,
      value: `${ev !== undefined ? formatAt(ev, lang) : ''}${d.kind === 'service' && d.ongoing ? ` · ${t.stillOngoing}` : ''}`,
      step: 'details',
    },
    { label: t.sourceLbl, value: sourceLabel[d.source][lang], step: 'details' },
    { label: t.location, value: d.area ? areaById(d.area).label[lang] : '', step: 'where' },
  ];
  return (
    <div className="space-y-3">
      <h3 className="font-display fs-xl font-bold text-navy-900">{t.reviewTitle}</h3>
      <dl className="divide-y divide-slate-100 rounded-2xl bg-white px-3 ring-1 ring-slate-200">
        {rows.map((r) => (
          <div key={r.label} className="flex items-start gap-2 py-2.5">
            <div className="min-w-0 flex-1">
              <dt className="fs-xs font-semibold text-slate-600">{r.label}</dt>
              <dd className="break-words fs-sm text-navy-900">{r.value}</dd>
            </div>
            <button
              type="button"
              onClick={() => dispatch({ type: 'gotoStep', step: r.step })}
              className="flex min-h-11 shrink-0 items-center gap-1 rounded-full px-2 fs-xs font-semibold text-accent-700 hover:bg-accent-50"
              aria-label={`${t.edit} ${r.label}`}
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden /> {t.edit}
            </button>
          </div>
        ))}
        <div className="py-2.5">
          <dt className="fs-xs font-semibold text-slate-600">{t.identity}</dt>
          <dd className="fs-sm text-navy-900">{t.identityValue}</dd>
        </div>
      </dl>

      {d.piiWarned && (
        <div className="rounded-2xl bg-amber-50 p-3 ring-1 ring-amber-300" role="alert">
          <p className="flex items-center gap-1.5 fs-sm font-bold text-amber-900">
            <TriangleAlert className="h-4 w-4" aria-hidden /> {t.piiTitle}
          </p>
          <p className="mt-1 fs-xs text-amber-900">{t.piiBody}</p>
          <div className="mt-2 grid gap-2">
            <BigButton onClick={() => dispatch({ type: 'redactDraft' })}>{t.piiFix}</BigButton>
            <BigButton variant="secondary" onClick={() => dispatch({ type: 'gotoStep', step: 'details' })}>
              {t.piiEdit}
            </BigButton>
          </div>
        </div>
      )}

      {dup && (
        <div className="rounded-2xl bg-accent-50 p-3 ring-1 ring-accent-200" role="alert">
          <p className="flex items-center gap-1.5 fs-sm font-bold text-navy-900">
            <Users className="h-4 w-4" aria-hidden /> {t.dupTitle}
          </p>
          <p className="mt-1 fs-xs text-navy-900">
            {dup.ref} · {subById(dup.sub).label[lang]} · {areaById(dup.area).label[lang]}. {t.dupBody(dup.confirmations)}
          </p>
          <div className="mt-2 grid gap-2">
            <BigButton onClick={() => dispatch({ type: 'dupConfirm' })}>{t.dupConfirm}</BigButton>
            <BigButton variant="secondary" onClick={() => dispatch({ type: 'dupNew' })}>
              {t.dupNew}
            </BigButton>
          </div>
          <p className="mt-2 fs-xs text-slate-700">{t.dupHint}</p>
        </div>
      )}

      {!d.piiWarned && !dup && (
        <>
          <p className="flex gap-2 rounded-xl bg-mist p-3 fs-xs text-slate-700">
            <Info className="h-4 w-4 shrink-0 text-accent-700" aria-hidden /> {t.usage}
          </p>
          <BigButton onClick={() => dispatch({ type: 'submit' })}>
            <Send className="h-[1.2em] w-[1.2em]" aria-hidden /> {t.send}
          </BigButton>
        </>
      )}
    </div>
  );
}

export default function ReportScreen(props: ScreenProps) {
  const { state, dispatch, t } = props;
  const d = state.draft;
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasErrors = Object.keys(d.errors).length > 0;

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [d.step]);

  return (
    <>
      <AppHeader {...props} onBack={() => dispatch({ type: 'back' })} />
      <Progress step={d.step} t={t} />
      <div ref={scrollRef} className="no-scrollbar flex-1 overflow-y-auto bg-mist p-4">
        {hasErrors && (
          <p className="mb-3 rounded-xl bg-red-50 p-3 fs-xs font-semibold text-red-800 ring-1 ring-red-200" role="alert">
            {t.errSummary}
          </p>
        )}
        {d.step === 'what' && <WhatStep {...props} />}
        {d.step === 'details' && <DetailsStep {...props} />}
        {d.step === 'where' && <WhereStep {...props} />}
        {d.step === 'review' && <ReviewStep {...props} />}
      </div>
      {d.step !== 'review' && (
        <div className="shrink-0 border-t border-slate-200 bg-white p-3">
          <BigButton onClick={() => dispatch({ type: 'nextStep' })}>{t.next}</BigButton>
        </div>
      )}
    </>
  );
}
