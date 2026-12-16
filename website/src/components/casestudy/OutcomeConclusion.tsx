import { ArrowRight, FileText, Presentation, Smartphone } from 'lucide-react';
import { Link } from 'react-router';
import fmh from '../../content/fixmyhood.json';
import { deliverables, docs } from '../../data/company';
import { CsSection, SubHeading } from './Parts';
import SlideViewer from './SlideViewer';

export function Outcome() {
  return (
    <CsSection
      id="outcome"
      number="10"
      title="Outcome and key insights"
      intro="FixMyHood delivers a researched, evaluated and refined design with a working prototype and final moderation rules. The work changed how we think about community information."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {fmh.insights.map((i, n) => (
          <div key={i.title} className="card card-hover p-7">
            <span className="font-display text-sm font-bold text-accent-700">Insight {n + 1}</span>
            <h3 className="mt-2 text-lg font-bold">{i.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">{i.text}</p>
          </div>
        ))}
      </div>
    </CsSection>
  );
}

export function Conclusion() {
  const resources = [
    { icon: Smartphone, title: 'Interactive prototype', text: 'Nine resident screens and the moderator console', to: '/work/fixmyhood/prototype' },
    { icon: Presentation, title: 'Presentation (PowerPoint)', text: 'The FixMyHood project presentation', href: docs.presentation },
    { icon: FileText, title: 'Full project analysis (Word)', text: 'Requirements, designs, prototype and evaluation plan', href: docs.analysis },
  ];
  return (
    <CsSection id="conclusion" number="11" title="Conclusion">
      <div className="prose-body max-w-3xl text-lg">
        {fmh.conclusion.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
      </div>

      <div id="presentation" className="mt-12 scroll-mt-28">
        <SubHeading>Project presentation</SubHeading>
        <SlideViewer />
      </div>

      <SubHeading>Project resources</SubHeading>
      <ul className="grid gap-4 md:grid-cols-3">
        {resources.map((r) => {
          const Icon = r.icon;
          const inner = (
            <>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="mt-4 flex items-center gap-1.5 font-bold text-navy-900">
                {r.title} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
              </span>
              <span className="mt-1 block text-sm text-slate-700">{r.text}</span>
            </>
          );
          return (
            <li key={r.title}>
              {r.to ? (
                <Link to={r.to} className="card card-hover group block h-full p-6">{inner}</Link>
              ) : (
                <a href={r.href} download className="card card-hover group block h-full p-6">{inner}</a>
              )}
            </li>
          );
        })}
      </ul>

      <SubHeading>Project deliverables</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th scope="col" className="px-5 py-3">Part</th>
              <th scope="col" className="px-5 py-3">Deliverable</th>
              <th scope="col" className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {deliverables.map((d) => (
              <tr key={d.part}>
                <td className="px-5 py-3 font-semibold text-navy-900">{d.part}</td>
                <td className="px-5 py-3">
                  {d.href.startsWith('/') && !d.href.startsWith('/docs') ? (
                    <Link to={d.href} className="font-semibold text-accent-700 hover:text-accent-800">{d.title}</Link>
                  ) : (
                    <a href={d.href} download className="font-semibold text-accent-700 hover:text-accent-800">{d.title}</a>
                  )}
                </td>
                <td className="px-5 py-3 text-slate-700">{d.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </CsSection>
  );
}
