import { Accessibility, Award, CheckCircle2 } from 'lucide-react';
import fmh from '../../content/fixmyhood.json';
import { altMockups } from './AltMockups';
import { CsSection, ProsCons, SubHeading } from './Parts';

type AltKey = 'map' | 'feed' | 'hybrid';
const KEYS: AltKey[] = ['map', 'feed', 'hybrid'];
const scoreLabel = ['', 'Weak', 'Partial', 'Strong'];
const scoreStyle = ['', 'bg-rose-50 text-rose-800', 'bg-amber-50 text-amber-900', 'bg-emerald-50 text-emerald-800'];

export function Alternatives() {
  const totals = KEYS.map((k) => fmh.guidingQuestions.reduce((s, q) => s + q.scores[k], 0));
  return (
    <CsSection
      id="alternatives"
      number="06"
      title="Design alternatives"
      intro="We developed three structurally different directions for submitting and discovering reports: start from the map, start from a feed, or combine both on one dashboard."
    >
      <div className="space-y-8">
        {fmh.alternatives.map((a) => {
          const Mock = altMockups[a.key as AltKey];
          const selected = a.key === 'hybrid';
          return (
            <article key={a.key} className={`grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-[240px_1fr] ${selected ? 'bg-accent-50 ring-2 ring-accent-600' : 'card'}`}>
              <div className="flex justify-center">
                <Mock />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-600">{a.label}</span>
                  {selected ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-accent-600 px-2.5 py-1 text-xs font-bold text-white">
                      <Award className="h-3.5 w-3.5" aria-hidden /> Selected
                    </span>
                  ) : (
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">Not selected</span>
                  )}
                </div>
                <h3 className="mt-1 text-2xl font-bold">{a.name}</h3>
                <p className="mt-2 text-slate-700">{a.summary}</p>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-600">Main interaction flow</p>
                <ol className="mt-2 flex flex-wrap gap-2">
                  {a.flow.map((f, i) => (
                    <li key={f} className="rounded-xl bg-white px-3 py-2 text-sm text-slate-800 ring-1 ring-slate-200">
                      <span className="mr-1.5 font-bold text-accent-700">{i + 1}</span>
                      {f}
                    </li>
                  ))}
                </ol>
                <div className="mt-6">
                  <ProsCons pros={a.strengths} cons={a.weaknesses} />
                </div>
                <p className="mt-5 flex gap-2 rounded-xl bg-white p-4 text-sm text-slate-800 ring-1 ring-slate-200">
                  <Accessibility className="mt-0.5 h-4 w-4 shrink-0 text-accent-700" aria-hidden />
                  <span>
                    <strong className="text-navy-900">Accessibility and inclusion: </strong>
                    {a.accessibility}
                  </span>
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <SubHeading>Evaluation against the guiding questions</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th scope="col" className="px-5 py-3">Guiding question</th>
              {fmh.alternatives.map((a) => (
                <th key={a.key} scope="col" className="px-5 py-3">{a.name}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fmh.guidingQuestions.map((q) => (
              <tr key={q.question}>
                <th scope="row" className="px-5 py-3 font-medium text-navy-900">{q.question}</th>
                {KEYS.map((k) => (
                  <td key={k} className="px-5 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${scoreStyle[q.scores[k]]}`}>{scoreLabel[q.scores[k]]}</span>
                  </td>
                ))}
              </tr>
            ))}
            <tr className="bg-navy-900 text-white">
              <th scope="row" className="px-5 py-3 font-bold">Total (out of 24)</th>
              {totals.map((t, i) => (
                <td key={i} className="px-5 py-3 font-display text-lg font-bold">{t}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate-600">{fmh.scoreKey}</p>

      <SubHeading>Comparative criteria</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th scope="col" className="px-5 py-3">Criterion</th>
              <th scope="col" className="px-5 py-3">Map-First</th>
              <th scope="col" className="px-5 py-3">Feed-First</th>
              <th scope="col" className="px-5 py-3">Hybrid</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fmh.criteriaMatrix.map(([c, a, b, h]) => (
              <tr key={c}>
                <th scope="row" className="px-5 py-3 font-medium text-navy-900">{c}</th>
                <td className="px-5 py-3 text-slate-700">{a}</td>
                <td className="px-5 py-3 text-slate-700">{b}</td>
                <td className="px-5 py-3 font-semibold text-navy-900">{h}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CsSection>
  );
}

export function SelectedDesign() {
  return (
    <CsSection id="selected" number="07" title="Selected design: Hybrid Map + Feed Dashboard" intro="Spatial context without map dependency. The hybrid was chosen as the foundation for FixMyHood.">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h3 className="text-xl font-bold">Why we chose it</h3>
          <ul className="mt-5 space-y-4">
            {fmh.selectedRationale.map((r) => (
              <li key={r} className="flex gap-3 text-slate-800">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" aria-hidden />
                <span className="leading-relaxed">{r}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-navy-900 p-7 text-white">
          <h3 className="text-lg font-bold text-white">Design principles applied</h3>
          <ul className="mt-5 space-y-4">
            {fmh.principles.map((p) => (
              <li key={p.name}>
                <p className="text-sm font-bold text-accent-300">{p.name}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-slate-300">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <SubHeading>Evaluated throughout: design reviews</SubHeading>
      <ol className="grid gap-4 md:grid-cols-2">
        {fmh.iterations.map((it) => (
          <li key={it.round} className="card p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-accent-700">{it.round}</p>
            <p className="mt-3 text-sm text-slate-800">
              <strong className="text-navy-900">Finding: </strong>
              {it.finding}
            </p>
            <p className="mt-2 text-sm text-slate-800">
              <strong className="text-navy-900">Change: </strong>
              {it.change}
            </p>
          </li>
        ))}
      </ol>
    </CsSection>
  );
}
