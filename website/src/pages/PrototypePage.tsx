import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Section } from '../components/ui/Section';
import FixMyHoodPrototype from '../prototype/FixMyHoodPrototype';

export default function PrototypePage() {
  return (
    <>
      <section className="bg-navy-900">
        <div className="container-page py-14 sm:py-16">
          <Link
            to="/work/fixmyhood"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to the case study
          </Link>
          <p className="eyebrow mt-6 text-accent-300">FixMyHood · Interactive prototype</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl">Try the resident app</h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Nine resident screens and the moderator console, connected with test data. Switch languages, go offline,
            deny location and moderate reports to see every success, error and recovery path.
          </p>
        </div>
      </section>
      <Section tone="mist">
        <FixMyHoodPrototype />
      </Section>
    </>
  );
}
