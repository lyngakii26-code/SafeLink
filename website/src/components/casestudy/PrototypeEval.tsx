import { ArrowRight, CheckCircle2, Route, TriangleAlert } from 'lucide-react';
import fmh from '../../content/fixmyhood.json';
import Button from '../ui/Button';
import ScreenPreview from '../../prototype/ScreenPreview';
import type { PresetId } from '../../prototype/presets';
import { CsSection, SubHeading } from './Parts';

const checklist: [string, string][] = [
  ['Entry point', 'Screen 1, neighbourhood dashboard'],
  ['Main task flow', 'Screens 3 to 5, report a concern'],
  ['Key controls', 'Category, time, area, Edit and Send'],
  ['Navigation', 'Back on every screen, Map/List toggle, filters'],
  ['Feedback', 'Step progress, confirmation, status notifications'],
  ['Error message', 'Inline field errors; Screen 8, not sent yet'],
  ['Recovery option', 'Saved draft with retry; manual area when GPS is denied'],
  ['Confirmation', 'Screen 6, reference and initial status'],
  ['Accessibility feature', 'EN/SW, text size, voice note, low-data list'],
  ['Human support or escalation', 'Screen 9, emergency guidance; help and moderator contact'],
];

export function PrototypeSection() {
  return (
    <CsSection
      id="prototype"
      number="08"
      title="Prototype"
      intro="A working, clickable prototype of the resident app with test data, connected to a moderator console. Nine screens cover the full success path and the error and recovery paths."
    >
      <ol className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
        {fmh.screens.map((s) => (
          <li key={s.id} className="flex flex-col">
            <div className="flex justify-center rounded-3xl bg-mist py-6">
              <ScreenPreview screen={s.id as PresetId} />
            </div>
            <div className="mt-5 flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">{s.number}</span>
              <div>
                <h3 className="font-sans text-lg font-bold text-navy-900">{s.title}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-700">{s.purpose}</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-10 rounded-2xl border border-slate-200 p-6 text-sm text-slate-800">
        <strong className="text-navy-900">Plus the secondary user's view. </strong>
        {fmh.moderatorScreen}
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl bg-emerald-50 p-7">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-emerald-800">
            <Route className="h-4 w-4" aria-hidden /> Main success path
          </p>
          <p className="mt-3 leading-relaxed text-slate-800">{fmh.successPath}</p>
        </div>
        <div className="rounded-3xl bg-amber-50 p-7">
          <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-900">
            <TriangleAlert className="h-4 w-4" aria-hidden /> Error and recovery path
          </p>
          <p className="mt-3 leading-relaxed text-slate-800">{fmh.errorPath}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {[
          { title: 'How the prototype gives feedback', items: fmh.feedbackMechanisms },
          { title: 'Accessibility features', items: fmh.accessibilityFeatures },
        ].map((b) => (
          <div key={b.title} className="card p-7">
            <h3 className="text-lg font-bold">{b.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {b.items.map((x) => (
                <li key={x} className="flex gap-2.5 text-sm text-slate-800">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden /> {x}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <SubHeading>Prototype checklist</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <tbody className="divide-y divide-slate-100">
            {checklist.map(([item, where]) => (
              <tr key={item}>
                <th scope="row" className="w-1/3 px-5 py-3 font-semibold text-navy-900">
                  <CheckCircle2 className="mr-2 inline h-4 w-4 text-emerald-600" aria-hidden />
                  {item}
                </th>
                <td className="px-5 py-3 text-slate-700">{where}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl bg-navy-900 p-8 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-2xl font-bold text-white">Try it yourself</h3>
          <p className="mt-1 text-slate-300">Go offline, deny location, switch to Kiswahili and moderate reports.</p>
        </div>
        <Button to="/work/fixmyhood/prototype">
          Open the interactive prototype <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Button>
      </div>
    </CsSection>
  );
}

export function Evaluation() {
  const ev = fmh.evaluation;
  return (
    <CsSection id="evaluation" number="09" title="Evaluation plan" intro="Four methods combine observation of real residents with expert inspection, so we learn what goes wrong and why.">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-7">
          <h3 className="text-lg font-bold">What we want to learn</h3>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm text-slate-800">
            {ev.goals.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ol>
        </div>
        <div className="card p-7">
          <h3 className="text-lg font-bold">Who will take part</h3>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-800">
            {ev.participants.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
      </div>

      <SubHeading>Methods</SubHeading>
      <div className="grid gap-4 sm:grid-cols-2">
        {ev.methods.map((m, i) => (
          <div key={m.name} className="flex gap-4 rounded-2xl bg-mist p-6">
            <span className="font-display text-2xl font-extrabold text-accent-700">0{i + 1}</span>
            <div>
              <h4 className="font-sans font-bold text-navy-900">{m.name}</h4>
              <p className="text-xs font-semibold text-slate-600">{m.who}</p>
              <p className="mt-1 text-sm text-slate-700">{m.why}</p>
            </div>
          </div>
        ))}
      </div>

      <SubHeading>Tasks and acceptance criteria</SubHeading>
      <div className="grid gap-6 lg:grid-cols-2">
        <ol className="space-y-2">
          {ev.tasks.map((t) => (
            <li key={t.id} className="flex gap-3 rounded-xl border border-slate-200 p-4 text-sm text-slate-800">
              <span className="font-mono font-bold text-accent-700">{t.id}</span> {t.text}
            </li>
          ))}
        </ol>
        <div className="card h-fit overflow-hidden">
          <table className="w-full text-left text-sm">
            <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-300">
              <tr>
                <th scope="col" className="px-5 py-3">Measure</th>
                <th scope="col" className="px-5 py-3">Target</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ev.criteria.map((c) => (
                <tr key={c.metric}>
                  <td className="px-5 py-3 text-slate-800">{c.metric}</td>
                  <td className="px-5 py-3 font-semibold text-navy-900">{c.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mt-8 rounded-2xl border-l-4 border-accent-600 bg-accent-50 p-6">
        <p className="text-sm font-bold uppercase tracking-wider text-accent-800">How findings improve the design</p>
        <p className="mt-2 text-navy-900">{ev.improvement}</p>
      </div>
    </CsSection>
  );
}
