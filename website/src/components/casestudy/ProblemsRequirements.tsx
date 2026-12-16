import { useState } from 'react';
import { Lightbulb, TriangleAlert } from 'lucide-react';
import fmh from '../../content/fixmyhood.json';
import { CsSection, ProsCons, SubHeading } from './Parts';

export function ProblemsOpportunities() {
  return (
    <CsSection
      id="problems"
      number="04"
      title="Key problems and opportunities"
      intro="Six barriers stop neighbourhood information from being useful today. Each opportunity responds to one or more of them."
    >
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-2 text-xl font-bold">
            <TriangleAlert className="h-5 w-5 text-rose-600" aria-hidden /> Problems and barriers
          </h3>
          <ol className="mt-5 space-y-3">
            {fmh.problems.map((p, i) => (
              <li key={p.title} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
                <span className="font-display text-lg font-extrabold text-rose-600">P{i + 1}</span>
                <div>
                  <p className="font-bold text-navy-900">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-xl font-bold">
            <Lightbulb className="h-5 w-5 text-accent-600" aria-hidden /> Opportunities
          </h3>
          <ol className="mt-5 space-y-3">
            {fmh.opportunities.map((p, i) => (
              <li key={p.title} className="flex gap-4 rounded-2xl bg-accent-50 p-5">
                <span className="font-display text-lg font-extrabold text-accent-700">O{i + 1}</span>
                <div>
                  <p className="font-bold text-navy-900">{p.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-800">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </CsSection>
  );
}

const TYPES = ['All', 'Functional', 'Usability', 'Accessibility', 'Data', 'Ethical', 'Contextual'] as const;
const priorityStyle: Record<string, string> = {
  Must: 'bg-navy-900 text-white',
  Should: 'bg-accent-100 text-accent-900',
  Could: 'bg-slate-100 text-slate-800',
};

export function Requirements() {
  const [filter, setFilter] = useState<(typeof TYPES)[number]>('All');
  const rows = fmh.requirements.filter((r) => filter === 'All' || r.type === filter);
  const count = (t: string) => fmh.requirements.filter((r) => r.type === t).length;
  const must = fmh.requirements.filter((r) => r.priority === 'Must').length;

  return (
    <CsSection
      id="requirements"
      number="05"
      title="Requirements, domain and technology"
      intro={`${fmh.requirements.length} requirements, classified by type and prioritised as Must, Should or Could have. ${must} are Must have.`}
    >
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter requirements by type">
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filter === t ? 'bg-accent-700 text-white shadow-sm' : 'bg-mist text-slate-800 hover:bg-accent-100 hover:text-accent-900'}`}
          >
            {t}
            {t !== 'All' && <span className="ml-1.5 opacity-70">{count(t)}</span>}
          </button>
        ))}
      </div>
      <div className="card mt-6 max-h-[560px] overflow-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="sticky top-0 bg-mist text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th scope="col" className="px-5 py-3">ID</th>
              <th scope="col" className="px-5 py-3">Requirement</th>
              <th scope="col" className="px-5 py-3">Type</th>
              <th scope="col" className="px-5 py-3">Priority</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="px-5 py-3 font-mono font-bold text-navy-900">{r.id}</td>
                <td className="px-5 py-3 text-slate-800">{r.text}</td>
                <td className="px-5 py-3 text-slate-700">{r.type}</td>
                <td className="px-5 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${priorityStyle[r.priority]}`}>{r.priority}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SubHeading>Domain analysis: the report lifecycle</SubHeading>
      <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {fmh.lifecycle.map((s, i) => (
          <li key={s.state} className="card p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-accent-700">Stage 0{i + 1}</p>
            <p className="mt-1 text-lg font-bold text-navy-900">{s.state}</p>
            <p className="mt-1 text-sm text-slate-700">{s.meaning}</p>
            <p className="mt-2 text-xs text-slate-600">
              Public wording: <span className="font-semibold text-navy-900">{s.wording}</span>
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-4 rounded-2xl border-l-4 border-accent-600 bg-accent-50 p-5 text-sm text-navy-900">{fmh.lifecycleNote}</p>

      <SubHeading>How other community platforms moderate</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th scope="col" className="px-5 py-3">Platform</th>
              <th scope="col" className="px-5 py-3">What it does</th>
              <th scope="col" className="px-5 py-3">What FixMyHood takes from it</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fmh.platformLessons.map((p) => (
              <tr key={p.platform}>
                <th scope="row" className="px-5 py-3 align-top font-semibold text-navy-900">{p.platform}</th>
                <td className="px-5 py-3 align-top text-slate-700">{p.practice}</td>
                <td className="px-5 py-3 align-top font-medium text-navy-900">{p.lesson}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SubHeading>FixMyHood moderation rules</SubHeading>
      <ol className="grid gap-4 md:grid-cols-2">
        {fmh.moderationRules.map((r, i) => (
          <li key={r.title} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">{i + 1}</span>
            <div>
              <p className="font-bold text-navy-900">{r.title}</p>
              <p className="mt-1 text-sm leading-relaxed text-slate-700">{r.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <SubHeading>Privacy tiers (Kenya Data Protection Act, 2019)</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-300">
            <tr>
              <th scope="col" className="px-5 py-3">Tier</th>
              <th scope="col" className="px-5 py-3">Information</th>
              <th scope="col" className="px-5 py-3">Access and retention</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fmh.privacyTiers.map((p) => (
              <tr key={p.tier}>
                <th scope="row" className="px-5 py-3 font-semibold text-navy-900">{p.tier}</th>
                <td className="px-5 py-3 text-slate-700">{p.data}</td>
                <td className="px-5 py-3 text-slate-700">{p.rule}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details className="mt-4 rounded-2xl bg-mist p-5">
        <summary className="cursor-pointer text-sm font-semibold text-navy-900">Core data entities</summary>
        <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
          {fmh.entities.map(([e, attrs]) => (
            <div key={e}>
              <dt className="font-semibold text-navy-900">{e}</dt>
              <dd className="text-slate-700">{attrs}</dd>
            </div>
          ))}
        </dl>
      </details>

      <SubHeading>Technology review</SubHeading>
      <div className="grid gap-5 md:grid-cols-2">
        {fmh.techReview.map((t) => (
          <div key={t.option} className="card p-6">
            <div className="flex items-start justify-between gap-3">
              <h4 className="font-sans text-base font-bold text-navy-900">{t.option}</h4>
              <span className="shrink-0 rounded-full bg-accent-50 px-2.5 py-1 text-xs font-bold text-accent-800">{t.verdict}</span>
            </div>
            <div className="mt-4">
              <ProsCons pros={t.pros} cons={t.cons} prosLabel="Advantages" consLabel="Limitations" />
            </div>
          </div>
        ))}
      </div>
    </CsSection>
  );
}
