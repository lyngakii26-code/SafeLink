import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import fmh from '../content/fixmyhood.json';
import Button from '../components/ui/Button';
import CtaBand from '../components/ui/CtaBand';
import ScreenPreview from '../prototype/ScreenPreview';
import { Overview, Problem } from '../components/casestudy/OverviewProblem';
import UsersSection from '../components/casestudy/UsersSection';
import { ProblemsOpportunities, Requirements } from '../components/casestudy/ProblemsRequirements';
import { Alternatives, SelectedDesign } from '../components/casestudy/AlternativesSelected';
import { PrototypeSection } from '../components/casestudy/PrototypeEval';
import { Evaluation } from '../components/casestudy/EvaluationSection';
import { Conclusion, Outcome } from '../components/casestudy/OutcomeConclusion';

const toc = [
  ['overview', 'Project overview'],
  ['problem', 'The problem'],
  ['users', 'Users and tasks'],
  ['problems', 'Problems and opportunities'],
  ['requirements', 'Requirements'],
  ['alternatives', 'Design alternatives'],
  ['selected', 'Selected design'],
  ['prototype', 'Prototype'],
  ['evaluation', 'Evaluation'],
  ['outcome', 'Outcome and insights'],
  ['conclusion', 'Conclusion'],
] as const;

function useActiveSection() {
  const [active, setActive] = useState<string>('overview');
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    toc.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  return active;
}

export default function CaseStudy() {
  const active = useActiveSection();
  return (
    <>
      <section className="relative overflow-hidden bg-navy-900">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="absolute -right-40 -top-24 h-[560px] w-[560px] rounded-full bg-accent-500/25 blur-3xl" aria-hidden />
        <div className="container-page relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Link to="/work" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white">
              <ArrowLeft className="h-4 w-4" aria-hidden /> All work
            </Link>
            <p className="eyebrow mt-8 text-accent-300">Case study · Community safety and local services</p>
            <h1 className="mt-3 text-5xl font-extrabold text-white sm:text-6xl">{fmh.name}</h1>
            <p className="mt-4 text-2xl font-semibold text-accent-200">{fmh.tagline}</p>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-slate-300">{fmh.subtitle}</p>
            <dl className="mt-10 grid max-w-xl gap-x-8 gap-y-5 sm:grid-cols-2">
              {fmh.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">{f.label}</dt>
                  <dd className="mt-1 text-sm text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-10">
              <Button to="/work/fixmyhood/prototype">
                Try the prototype <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
          <div className="hidden justify-center gap-4 lg:flex">
            <div className="translate-y-8">
              <ScreenPreview screen="home" />
            </div>
            <ScreenPreview screen="review" />
          </div>
        </div>
      </section>

      <div className="container-page grid gap-12 py-16 lg:grid-cols-[220px_1fr] lg:py-20">
        <nav aria-label="Case study sections" className="hidden lg:block">
          <ol className="sticky top-28 space-y-1 border-l border-slate-200">
            {toc.map(([id, label], i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  className={`-ml-px block rounded-r-lg border-l-[3px] py-1.5 pl-4 text-sm transition ${
                    active === id
                      ? 'border-accent-700 bg-accent-100 font-semibold text-accent-900'
                      : 'border-transparent text-slate-600 hover:border-accent-300 hover:bg-accent-50 hover:text-accent-800'
                  }`}
                >
                  <span className="mr-2 font-mono text-xs text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                  {label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="min-w-0">
          <Overview />
          <Problem />
          <UsersSection />
          <ProblemsOpportunities />
          <Requirements />
          <Alternatives />
          <SelectedDesign />
          <PrototypeSection />
          <Evaluation />
          <Outcome />
          <Conclusion />
        </div>
      </div>
      <CtaBand title="Facing a similar challenge?" text="We help institutions and service providers design services residents trust. Let's talk about yours." />
    </>
  );
}
