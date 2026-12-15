import { ArrowRight } from 'lucide-react';
import Button from './Button';

export default function CtaBand({
  title = 'Have a problem worth solving?',
  text = 'Tell us about the people you serve and the challenge in front of you. We will come back within two working days with how we would approach it.',
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-navy-900 px-8 py-14 sm:px-14 sm:py-16">
          <div className="bg-grid absolute inset-0" aria-hidden />
          <div className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-accent-500/30 blur-3xl" aria-hidden />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">{title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-300">{text}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Button to="/contact" variant="primary">
                Start a conversation <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Button>
              <Button to="/work" variant="outline-light">
                See our work
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
