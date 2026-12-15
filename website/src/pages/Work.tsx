import { ArrowRight } from 'lucide-react';
import { PageHero, Section } from '../components/ui/Section';
import ProjectCard from '../components/ui/ProjectCard';
import Button from '../components/ui/Button';
import CtaBand from '../components/ui/CtaBand';
import ScreenPreview from '../prototype/ScreenPreview';
import { projects } from '../data/company';
import fmh from '../content/fixmyhood.json';

export default function Work() {
  const featured = projects.find((p) => p.featured)!;
  const rest = projects.filter((p) => !p.featured);
  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Our Work"
        intro="A selection of products we have designed for students, residents, patients and traders across Kenya. Each one began with the people it serves."
      />
      <Section>
        <article className="card overflow-hidden lg:grid lg:grid-cols-[1.1fr_1fr]">
          <div className="p-8 sm:p-12">
            <span className="inline-flex rounded-full bg-accent-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Main case study
            </span>
            <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-slate-500">
              {featured.sector} · {featured.year}
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{featured.name}</h2>
            <p className="mt-2 text-lg font-medium text-accent-700">{fmh.tagline}</p>
            <p className="mt-4 leading-relaxed text-slate-600">{fmh.summary}</p>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              {fmh.facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">{f.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-navy-900">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/work/fixmyhood" variant="secondary">
                Read the case study <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Button>
              <Button to="/work/fixmyhood/prototype" variant="ghost">
                Try the prototype
              </Button>
            </div>
          </div>
          <div className="flex items-center justify-center bg-gradient-to-br from-navy-900 to-accent-700 p-10">
            <ScreenPreview screen="home" />
          </div>
        </article>

        <h2 className="mt-20 text-2xl font-bold">More projects</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
