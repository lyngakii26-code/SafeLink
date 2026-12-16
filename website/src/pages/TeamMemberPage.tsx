import { Link, Navigate, useParams } from 'react-router';
import { ArrowLeft, Linkedin, Mail, MapPinned } from 'lucide-react';
import { Section } from '../components/ui/Section';
import TeamCard, { Avatar } from '../components/ui/TeamCard';
import { company, team } from '../data/company';

export default function TeamMemberPage() {
  const { slug } = useParams();
  const member = team.find((m) => m.slug === slug);
  if (!member) return <Navigate to="/team" replace />;
  const others = team.filter((m) => m.slug !== member.slug);
  const email = member.email ?? company.email;

  return (
    <>
      <section className="bg-navy-900">
        <div className="container-page py-16 sm:py-20">
          <Link to="/team" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden /> All team members
          </Link>
          <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-center">
            <div className="h-40 w-40 shrink-0 overflow-hidden rounded-3xl ring-4 ring-white/10">
              <Avatar member={member} size="lg" />
            </div>
            <div>
              <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{member.name}</h1>
              <p className="mt-2 text-lg font-semibold text-accent-300">{member.role}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a href={`mailto:${email}`} className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">
                  <Mail className="h-4 w-4" aria-hidden /> {email}
                </a>
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden /> LinkedIn
                    <span className="sr-only"> profile of {member.name} (opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="prose-body lg:col-span-2">
            <h2 className="mb-4 text-2xl font-bold">Profile</h2>
            {member.longBio.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div className="mt-10 rounded-2xl bg-mist p-6">
              <p className="eyebrow">
                <MapPinned className="h-4 w-4" aria-hidden /> Role on FixMyHood
              </p>
              <p className="mt-3 text-slate-800">{member.fixmyhood}</p>
              <Link to="/work/fixmyhood" className="mt-4 inline-block text-sm font-semibold text-accent-700 hover:text-accent-800">
                Read the case study →
              </Link>
            </div>
          </div>
          <aside className="card h-fit p-7">
            <h2 className="text-lg font-bold">Areas of focus</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {member.focus.map((f) => (
                <li key={f} className="rounded-full bg-accent-50 px-3 py-1 text-sm font-medium text-accent-800">
                  {f}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <Section tone="mist">
        <h2 className="text-2xl font-bold">Also on the team</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {others.map((m) => (
            <TeamCard key={m.slug} member={m} compact />
          ))}
        </div>
      </Section>
    </>
  );
}
