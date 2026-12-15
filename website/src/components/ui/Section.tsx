import type { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  tone?: 'white' | 'mist' | 'navy';
  className?: string;
  children: ReactNode;
}

export function Section({ id, tone = 'white', className = '', children }: SectionProps) {
  const toneClass = {
    white: 'bg-white',
    mist: 'bg-mist',
    navy: 'bg-navy-900 text-slate-300',
  }[tone];
  return (
    <section id={id} className={`${toneClass} py-20 sm:py-24 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

interface HeadingProps {
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', light = false }: HeadingProps) {
  return (
    <div className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className={`eyebrow ${light ? 'text-accent-300' : ''}`}>{eyebrow}</p>}
      <h2 className={`mt-3 text-3xl font-bold sm:text-4xl ${light ? 'text-white' : ''}`}>{title}</h2>
      {intro && (
        <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-slate-300' : 'text-slate-600'}`}>{intro}</p>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy-900">
      <div className="bg-grid absolute inset-0" aria-hidden />
      <div
        className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-accent-500/25 blur-3xl"
        aria-hidden
      />
      <div className="container-page relative py-20 sm:py-28">
        <p className="eyebrow text-accent-300">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold text-white sm:text-5xl lg:text-6xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">{intro}</p>
      </div>
    </section>
  );
}
