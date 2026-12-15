import { Link } from 'react-router';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/company';

export default function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  return (
    <Link
      to={`/work/${project.slug}`}
      className="card card-hover group flex h-full flex-col overflow-hidden"
      aria-label={`${project.name}: ${project.summary}`}
    >
      <div className="relative h-48 overflow-hidden bg-navy-900">
        <img
          src={project.image.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
          style={{ objectPosition: project.image.position ?? 'center' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" aria-hidden />
        <div className="relative flex h-full items-end justify-between p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/30 backdrop-blur">
            <Icon className="h-5 w-5" aria-hidden />
          </span>
          {project.featured && (
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-900">Main case study</span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
          {project.sector} · {project.year}
        </p>
        <h3 className="mt-2 flex items-center gap-2 text-xl font-bold">
          {project.name}
          <ArrowUpRight
            className="h-4 w-4 text-slate-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-600"
            aria-hidden
          />
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-700">{project.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full bg-mist px-3 py-1 text-xs font-medium text-slate-700">
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
