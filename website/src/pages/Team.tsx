import { PageHero, Section, SectionHeading } from '../components/ui/Section';
import TeamCard from '../components/ui/TeamCard';
import CtaBand from '../components/ui/CtaBand';
import { team } from '../data/company';

export default function Team() {
  return (
    <>
      <PageHero
        eyebrow="Our team"
        title="The people behind SafeLink"
        intro="We combine field research, product thinking and interface craft. Every project is delivered by the same people who scoped it."
      />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <TeamCard key={m.slug} member={m} />
          ))}
        </div>
      </Section>
      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            eyebrow="How we work together"
            title="One team from first interview to final handover"
            intro="Research, product, interface and design leadership work side by side in every engagement, so insights are never lost between phases."
          />
          <ul className="grid gap-4 sm:grid-cols-2">
            {[
              ['Shared research', 'Everyone joins field sessions, not just the researcher.'],
              ['Weekly critique', 'Designs are reviewed against agreed principles and requirements.'],
              ['Open documentation', 'Decisions and their rationale are written down and shared with clients.'],
              ['Measured outcomes', 'We agree success criteria before design begins.'],
            ].map(([t, d]) => (
              <li key={t} className="card p-5">
                <h3 className="font-bold">{t}</h3>
                <p className="mt-1 text-sm text-slate-600">{d}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <CtaBand title="Want to work with us?" />
    </>
  );
}
