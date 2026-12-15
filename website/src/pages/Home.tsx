import { Link } from 'react-router';
import { ArrowRight, CheckCircle2, MapPinned } from 'lucide-react';
import Button from '../components/ui/Button';
import { Section, SectionHeading } from '../components/ui/Section';
import ProjectCard from '../components/ui/ProjectCard';
import TeamCard from '../components/ui/TeamCard';
import CtaBand from '../components/ui/CtaBand';
import ScreenPreview from '../prototype/ScreenPreview';
import { approach, projects, team } from '../data/company';
import fmh from '../content/fixmyhood.json';

const heroStats = [
  ['4', 'Products designed'],
  ['3', 'Sectors served'],
  ['2', 'Languages by default'],
];

function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div className="absolute -right-32 top-10 h-[520px] w-[520px] rounded-full bg-accent-500/25 blur-3xl" aria-hidden />
      <div className="container-page relative grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[1.15fr_1fr]">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-accent-200">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-400" /> Product design studio · Nairobi
          </p>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            Designing Practical Digital Solutions for Everyday Problems
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            SafeLink Technologies is a company focused on solving real challenges in education, communities and local
            services across Kenya.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button to="/work/fixmyhood">
              View Case Study <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Button>
            <Button to="/work" variant="outline-light">
              See Our Work
            </Button>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {heroStats.map(([v, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-slate-400">{l}</dt>
                <dd className="font-display text-3xl font-bold text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative hidden justify-center lg:flex">
          <div className="absolute inset-0 m-auto h-[420px] w-[420px] rounded-full border border-white/10" aria-hidden />
          <div className="relative rotate-[-3deg] transition duration-500 hover:rotate-0">
            <ScreenPreview screen="home" />
          </div>
          <div className="absolute -left-2 bottom-24 rounded-2xl bg-white p-4 shadow-lift">
            <p className="text-xs font-semibold text-slate-600">Water shortage · Highpoint</p>
            <p className="text-sm font-bold text-navy-900">6 residents reported this</p>
            <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-accent-700">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Community-corroborated
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const featuredPoints = [
  'Separate times for when it happened and when it was reported',
  'Reporter identity private by default, with generalised locations',
  'Plain-language credibility: community-reported, corroborated or confirmed',
  'Map and low-data list views, in English and Kiswahili',
];

function Featured() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">
            <MapPinned className="h-4 w-4" aria-hidden /> Featured project
          </p>
          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">FixMyHood</h2>
          <p className="mt-2 text-lg font-medium text-accent-700">{fmh.tagline}</p>
          <p className="mt-5 leading-relaxed text-slate-600">{fmh.summary}</p>
          <ul className="mt-6 space-y-3">
            {featuredPoints.map((x) => (
              <li key={x} className="flex gap-3 text-slate-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-500" aria-hidden /> {x}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/work/fixmyhood" variant="secondary">
              Read the case study <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Button>
            <Button to="/work/fixmyhood/prototype" variant="ghost">
              Try the prototype
            </Button>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-accent-50 to-mist">
          <div className="flex justify-center gap-4 px-4 py-10">
            <div className="hidden translate-y-6 sm:block">
              <ScreenPreview screen="discover" />
            </div>
            <ScreenPreview screen="detail" />
          </div>
        </div>
      </div>
    </Section>
  );
}

function SectionLink({ to, children }: { to: string; children: string }) {
  return (
    <Link to={to} className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-accent-700 hover:text-accent-800">
      {children} <ArrowRight className="h-4 w-4" aria-hidden />
    </Link>
  );
}

function SelectedWork() {
  return (
    <Section tone="mist">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Selected work"
          title="Products that work where people are"
          intro="From campus finance offices to clinic waiting rooms and market stalls, we design for the devices, networks and languages people actually use."
        />
        <SectionLink to="/work">All projects</SectionLink>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </Section>
  );
}
function Approach() {
  return (
    <Section>
      <SectionHeading
        eyebrow="Our approach"
        title="Grounded in research. Proven with real users."
        intro="Every engagement follows the same disciplined path, so each decision can be traced from the first interview to the final screen."
        align="center"
      />
      <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {approach.map((a, i) => {
          const Icon = a.icon;
          return (
            <li key={a.title} className="card card-hover relative p-7">
              <span className="absolute right-6 top-6 font-display text-3xl font-extrabold text-accent-600" aria-hidden>
                0{i + 1}
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.text}</p>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

function TeamPreview() {
  return (
    <Section tone="mist">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Our team"
          title="A focused team with the full range of skills"
          intro="Research, product, interface and design leadership under one roof."
        />
        <SectionLink to="/team">Meet the team</SectionLink>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m) => (
          <TeamCard key={m.slug} member={m} compact />
        ))}
      </div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Featured />
      <SelectedWork />
      <Approach />
      <TeamPreview />
      <CtaBand />
    </>
  );
}
