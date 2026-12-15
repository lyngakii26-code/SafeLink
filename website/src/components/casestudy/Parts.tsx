import type { ReactNode } from 'react';
import { CheckCircle2, MinusCircle } from 'lucide-react';

export function CsSection({
  id,
  number,
  title,
  intro,
  children,
}: {
  id: string;
  number: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-slate-200 py-16 first:border-t-0 first:pt-0">
      <p className="font-display text-sm font-bold text-accent-500">{number}</p>
      <h2 className="mt-1 text-3xl font-bold sm:text-[2.1rem]">{title}</h2>
      {intro && <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-600">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

export function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="mb-5 mt-12 text-xl font-bold first:mt-0">{children}</h3>;
}

export function InfoCard({ title, text, tone = 'white' }: { title: string; text: string; tone?: 'white' | 'mist' }) {
  return (
    <div className={`rounded-2xl p-6 ${tone === 'white' ? 'card' : 'bg-mist'}`}>
      <h4 className="font-sans text-base font-bold text-navy-900">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
    </div>
  );
}

export function ProsCons({ pros, cons, prosLabel = 'Strengths', consLabel = 'Weaknesses' }: {
  pros: string[];
  cons: string[];
  prosLabel?: string;
  consLabel?: string;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{prosLabel}</p>
        <ul className="mt-2 space-y-1.5">
          {pros.map((p) => (
            <li key={p} className="flex gap-2 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden /> {p}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-rose-700">{consLabel}</p>
        <ul className="mt-2 space-y-1.5">
          {cons.map((p) => (
            <li key={p} className="flex gap-2 text-sm text-slate-700">
              <MinusCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden /> {p}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Quote({ children }: { children: ReactNode }) {
  return (
    <blockquote className="border-l-4 border-accent-500 pl-4 text-sm italic leading-relaxed text-slate-700">
      {children}
    </blockquote>
  );
}
