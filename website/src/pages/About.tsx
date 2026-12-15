import { Accessibility, HeartHandshake, Smartphone, Wrench } from 'lucide-react';
import { PageHero, Section, SectionHeading } from '../components/ui/Section';
import CtaBand from '../components/ui/CtaBand';
import { focusAreas } from '../data/company';

const philosophy = [
  {
    icon: HeartHandshake,
    title: 'User-centred',
    text: 'We design with the people affected, not just for them. Research comes before screens, and every decision is checked against what we learned in the field.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-first',
    text: 'Most of our users meet our products on an entry-level Android phone with a small data bundle. We design for that first and enhance from there.',
  },
  {
    icon: Accessibility,
    title: 'Inclusive',
    text: 'Two languages, readable text, labelled controls and voice where typing is hard. Accessibility is part of the definition of done, not an extra.',
  },
  {
    icon: Wrench,
    title: 'Practical for local contexts',
    text: 'Informal addresses, weak signal, mobile money and shared phones are design inputs, not edge cases. We build for how things really work here.',
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About SafeLink"
        title="We connect people to the services they depend on"
        intro="SafeLink Technologies is a Nairobi-based product design company. We help institutions, local service providers and communities turn everyday frustrations into simple, dependable digital services."
      />

      <Section>
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Who we are" title="A product studio built for Kenyan realities" />
            <div className="prose-body mt-6">
              <p>
                We are a multidisciplinary team of researchers and designers. We work where digital services most often
                fail people: registration desks, clinic queues, campus offices, market stalls and neighbourhoods where
                no one is sure who to call.
              </p>
              <p>
                Our clients come to us when they need more than a nice-looking app. They need a service that people
                will actually use on the phones they own, in the language they prefer, under the conditions they face.
                We bring the research, design and validation to make that happen.
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-navy-900 p-10 text-white">
            <div className="bg-grid absolute inset-0" aria-hidden />
            <div className="relative">
              <p className="eyebrow text-accent-300">Our mission</p>
              <p className="mt-4 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                To make essential services simple, trustworthy and accessible to every Kenyan, whatever phone they
                carry and whatever language they speak.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="mist">
        <SectionHeading eyebrow="Focus areas" title="Where we work" align="center" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {focusAreas.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="card card-hover p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{f.text}</p>
              </div>
            );
          })}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Design philosophy"
          title="Four principles behind everything we ship"
          intro="These principles are the standard we hold every project to, and the questions we ask in every design review."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {philosophy.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="flex gap-5 rounded-2xl border border-slate-200 p-7 transition hover:border-accent-200">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="text-lg font-bold">{p.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>
      <CtaBand />
    </>
  );
}
