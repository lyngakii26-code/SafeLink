import { Building2, TriangleAlert, Users as UsersIcon } from 'lucide-react';
import fmh from '../../content/fixmyhood.json';
import { CsSection, InfoCard, Quote, SubHeading } from './Parts';

export default function UsersSection() {
  return (
    <CsSection
      id="users"
      number="03"
      title="Users and tasks"
      intro="FixMyHood serves the residents who share and look for neighbourhood information, and the moderators who keep it safe and accurate."
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <h3 className="flex items-center gap-2 text-xl font-bold">
            <UsersIcon className="h-5 w-5 text-accent-600" aria-hidden /> Primary users
          </h3>
          <div className="mt-5 space-y-3">
            {fmh.primaryUsers.map((u) => (
              <InfoCard key={u.title} title={u.title} text={u.text} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="flex items-center gap-2 text-xl font-bold">
            <Building2 className="h-5 w-5 text-accent-600" aria-hidden /> Secondary users
          </h3>
          <div className="mt-5 space-y-3">
            {fmh.secondaryUsers.map((u) => (
              <InfoCard key={u.title} title={u.title} text={u.text} tone="mist" />
            ))}
          </div>
        </div>
      </div>

      <SubHeading>Stakeholders</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th scope="col" className="px-5 py-3">Stakeholder</th>
              <th scope="col" className="px-5 py-3">Interest or responsibility</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fmh.stakeholders.map((s) => (
              <tr key={s.name}>
                <th scope="row" className="px-5 py-3 font-semibold text-navy-900">{s.name}</th>
                <td className="px-5 py-3 text-slate-700">{s.interest}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SubHeading>Personas</SubHeading>
      <p className="-mt-2 mb-5 text-sm text-slate-600">Personas are working hypotheses built from the problem analysis. They will be revised with interview and observation findings.</p>
      <div className="grid gap-6 lg:grid-cols-3">
        {fmh.personas.map((p) => (
          <article key={p.name} className="card flex flex-col p-7">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-600 to-navy-700 font-display text-lg font-bold text-white">
                {p.initials}
              </span>
              <div>
                <h4 className="font-sans text-lg font-bold text-navy-900">{p.name}</h4>
                <p className="text-sm text-accent-800">{p.role}</p>
              </div>
            </div>
            <div className="mt-5">
              <Quote>“{p.quote}”</Quote>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">{p.background}</p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-600">Goals</p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-slate-800">
              {p.goals.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-slate-600">Frustrations</p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-sm text-slate-800">
              {p.frustrations.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
            <p className="mt-auto pt-5 text-xs text-slate-700">
              <span className="font-semibold text-navy-900">Design need: </span>
              {p.design}
            </p>
          </article>
        ))}
      </div>

      <SubHeading>Task analysis</SubHeading>
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="card p-6">
          <h4 className="font-sans font-bold text-navy-900">Today: learning about a concern</h4>
          <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
            {fmh.currentTask.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <caption className="px-5 pt-5 text-left font-sans font-bold text-navy-900">Hierarchical task analysis</caption>
            <thead className="text-xs uppercase tracking-wider text-slate-600">
              <tr>
                <th scope="col" className="px-5 py-3">Goal</th>
                <th scope="col" className="px-5 py-3">Subtasks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {fmh.hta.map((h) => (
                <tr key={h.goal}>
                  <th scope="row" className="px-5 py-3 align-top font-semibold text-navy-900">{h.goal}</th>
                  <td className="px-5 py-3 text-slate-700">{h.subtasks}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mx-5 mb-5 rounded-xl bg-mist p-3 text-sm text-slate-700">
            <strong className="text-navy-900">Plan: </strong>
            {fmh.htaPlan}
          </p>
        </div>
      </div>

      <SubHeading>Error and recovery scenarios</SubHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fmh.errorScenarios.map((e) => (
          <div key={e.title} className="rounded-2xl bg-amber-50 p-5">
            <p className="flex items-center gap-2 font-bold text-navy-900">
              <TriangleAlert className="h-4 w-4 text-amber-700" aria-hidden /> {e.title}
            </p>
            <p className="mt-1.5 text-sm text-slate-800">{e.text}</p>
          </div>
        ))}
      </div>
    </CsSection>
  );
}
