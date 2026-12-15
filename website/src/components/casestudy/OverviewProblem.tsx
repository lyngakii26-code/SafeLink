import { Check, X } from 'lucide-react';
import fmh from '../../content/fixmyhood.json';
import { CsSection, InfoCard, ProsCons, SubHeading } from './Parts';

export function Overview() {
  return (
    <CsSection id="overview" number="01" title="Project overview" intro={fmh.summary}>
      <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {fmh.pilotTargets.map((p) => (
          <div key={p.label} className="flex flex-col-reverse rounded-2xl bg-navy-900 p-6 text-white">
            <dt className="mt-2 text-sm text-slate-300">{p.label}</dt>
            <dd className="font-display text-4xl font-extrabold">{p.value}</dd>
          </div>
        ))}
      </dl>

      <SubHeading>What FixMyHood is, and is not</SubHeading>
      <div className="card overflow-hidden">
        <div className="grid grid-cols-2 bg-mist text-xs font-bold uppercase tracking-wider text-slate-600">
          <p className="px-5 py-3">FixMyHood is</p>
          <p className="px-5 py-3">FixMyHood is not</p>
        </div>
        <ul className="divide-y divide-slate-100">
          {fmh.isNot.map(([is, not]) => (
            <li key={is} className="grid grid-cols-2 text-sm">
              <p className="flex gap-2 px-5 py-3 text-slate-800">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden /> {is}
              </p>
              <p className="flex gap-2 px-5 py-3 text-slate-800">
                <X className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" aria-hidden /> {not}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="card p-7">
          <h3 className="text-lg font-bold">Engagement</h3>
          <dl className="mt-4 divide-y divide-slate-100">
            {fmh.facts.map((f) => (
              <div key={f.label} className="grid grid-cols-[110px_1fr] gap-4 py-3 text-sm">
                <dt className="font-semibold text-slate-600">{f.label}</dt>
                <dd className="text-navy-900">{f.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 rounded-xl bg-mist p-4 text-sm text-slate-800">
            <strong className="text-navy-900">Research question: </strong>
            {fmh.researchQuestion}
          </p>
        </div>
        <div className="card p-7">
          <h3 className="text-lg font-bold">What we delivered</h3>
          <ul className="mt-4 space-y-3">
            {fmh.outcomes.map((o, i) => (
              <li key={o} className="flex gap-3 text-sm text-slate-800">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-50 text-xs font-bold text-accent-800">{i + 1}</span>
                {o}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </CsSection>
  );
}

export function Problem() {
  return (
    <CsSection id="problem" number="02" title="The problem: Juja and JKUAT Main Campus">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 to-navy-700 p-8 sm:p-10">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <p className="eyebrow relative text-accent-300">Problem statement</p>
        <p className="relative mt-4 font-display text-xl font-semibold leading-relaxed text-white sm:text-2xl">{fmh.problemStatement}</p>
      </div>
      <div className="prose-body mt-10 max-w-3xl">
        {fmh.problemNarrative.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <SubHeading>Why it matters</SubHeading>
      <ul className="grid gap-3 sm:grid-cols-2">
        {fmh.whyItMatters.map((w) => (
          <li key={w} className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-800">
            {w}
          </li>
        ))}
      </ul>

      <SubHeading>Context of use</SubHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fmh.contextOfUse.map((c) => (
          <InfoCard key={c.title} title={c.title} text={c.text} />
        ))}
      </div>

      <SubHeading>Research approach</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-300">
            <tr>
              <th scope="col" className="px-5 py-3">Method</th>
              <th scope="col" className="px-5 py-3">Participants or material</th>
              <th scope="col" className="px-5 py-3">Purpose</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fmh.researchPlan.map((r) => (
              <tr key={r.method}>
                <th scope="row" className="px-5 py-3 font-semibold text-navy-900">{r.method}</th>
                <td className="px-5 py-3 text-slate-700">{r.who}</td>
                <td className="px-5 py-3 text-slate-700">{r.purpose}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details className="mt-4 rounded-2xl bg-mist p-5">
        <summary className="cursor-pointer text-sm font-semibold text-navy-900">Interview themes</summary>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
          {fmh.interviewThemes.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
      </details>

      <SubHeading>How residents share this information today</SubHeading>
      <div className="grid gap-5 lg:grid-cols-2">
        {fmh.existingSystems.map((s) => (
          <div key={s.name} className="card p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">{s.type}</p>
            <h4 className="mt-1 font-sans text-lg font-bold text-navy-900">{s.name}</h4>
            <div className="mt-4">
              <ProsCons pros={s.pros} cons={s.cons} prosLabel="Works well" consLabel="Falls short" />
            </div>
          </div>
        ))}
      </div>

      <SubHeading>Comparison with FixMyStreet</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[620px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th scope="col" className="px-5 py-3">Dimension</th>
              <th scope="col" className="px-5 py-3">FixMyStreet</th>
              <th scope="col" className="px-5 py-3">FixMyHood</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fmh.fixMyStreet.map(([d, a, b]) => (
              <tr key={d}>
                <th scope="row" className="px-5 py-3 font-semibold text-navy-900">{d}</th>
                <td className="px-5 py-3 text-slate-700">{a}</td>
                <td className="px-5 py-3 text-slate-800">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 rounded-2xl border-l-4 border-accent-600 bg-accent-50 p-6">
        <p className="text-sm font-bold uppercase tracking-wider text-accent-800">The gap</p>
        <p className="mt-2 text-navy-900">{fmh.gap}</p>
      </div>
    </CsSection>
  );
}
