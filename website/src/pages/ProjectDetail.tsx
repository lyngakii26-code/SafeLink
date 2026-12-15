import { Link, Navigate, useParams } from 'react-router';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { Section } from '../components/ui/Section';
import ProjectCard from '../components/ui/ProjectCard';
import CtaBand from '../components/ui/CtaBand';
import { projects } from '../data/company';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return <Navigate to="/work" replace />;
  const Icon = project.icon;
  const others = projects.filter((p) => p.slug !== project.slug);

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900">
        <img
          src={project.image.src}
          alt={project.image.alt}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: project.image.position ?? 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/30" aria-hidden />
        <p className="absolute bottom-3 right-4 text-[11px] text-white/70">
          Photo:{' '}
          <a href={project.image.creditUrl} target="_blank" rel="noopener" className="underline hover:text-white">
            {project.image.credit} on Unsplash
          </a>
        </p>
        <div className="container-page relative py-20 sm:py-28">
          <Link to="/work" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All work
          </Link>
          <span className="mt-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white ring-1 ring-white/25">
            <Icon className="h-7 w-7" aria-hidden />
          </span>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-white/70">
            {project.sector} · {project.year}
          </p>
          <h1 className="mt-2 text-4xl font-extrabold text-white sm:text-5xl">{project.name}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/85">{project.description}</p>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold">The challenge</h2>
            <p className="mt-4 leading-relaxed text-slate-600">{project.challenge}</p>
            <h2 className="mt-12 text-2xl font-bold">Our approach</h2>
            <ol className="mt-5 space-y-4">
              {project.approach?.map((a, i) => (
                <li key={a} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-slate-700">{a}</p>
                </li>
              ))}
            </ol>
          </div>
          <aside className="card h-fit p-7">
            <h2 className="text-lg font-bold">Highlights</h2>
            <ul className="mt-4 space-y-3">
              {project.highlights?.map((h) => (
                <li key={h} className="flex gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" aria-hidden /> {h}
                </li>
              ))}
            </ul>
            <h2 className="mt-8 text-lg font-bold">Services</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <li key={t} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-slate-600">
                  {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="text-2xl font-bold">More work</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {others.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
