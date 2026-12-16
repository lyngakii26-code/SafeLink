import { CheckCircle2, CircleCheck, Wrench } from 'lucide-react';
import fmh from '../../content/fixmyhood.json';
import { CsSection, SubHeading } from './Parts';

const statusStyle: Record<string, string> = {
  Pass: 'bg-emerald-50 text-emerald-800',
  Fixed: 'bg-accent-100 text-accent-900',
  'Kept by design': 'bg-slate-100 text-slate-800',
};
const severityLabel = ['0 · None', '1 · Cosmetic', '2 · Minor', '3 · Major', '4 · Critical'];

function Chip({ value }: { value: string }) {
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${statusStyle[value] ?? 'bg-slate-100 text-slate-800'}`}>{value}</span>;
}

export function Evaluation() {
  const ev = fmh.evaluation;
  const fixed = ev.heuristicFindings.filter((h) => h.status === 'Fixed').length;
  const a11yPass = ev.accessibilityResults.filter((a) => a.status !== 'Fail').length;

  return (
    <CsSection
      id="evaluation"
      number="09"
      title="Evaluation"
      intro="Four methods combine expert inspection of the prototype with observation of residents, so we learn what goes wrong and why."
    >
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

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { v: `${ev.heuristicFindings.length}`, l: 'Heuristic issues found' },
          { v: `${fixed}`, l: 'Issues fixed in the prototype' },
          { v: `${a11yPass}/${ev.accessibilityResults.length}`, l: 'Accessibility checks passing' },
        ].map((s) => (
          <div key={s.l} className="flex flex-col-reverse rounded-2xl bg-navy-900 p-6 text-white">
            <dt className="mt-1 text-sm text-slate-300">{s.l}</dt>
            <dd className="font-display text-4xl font-extrabold">{s.v}</dd>
          </div>
        ))}
      </dl>

      <SubHeading>Heuristic evaluation results</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-300">
            <tr>
              <th scope="col" className="px-4 py-3">ID</th>
              <th scope="col" className="px-4 py-3">Heuristic</th>
              <th scope="col" className="px-4 py-3">Issue found</th>
              <th scope="col" className="px-4 py-3">Severity</th>
              <th scope="col" className="px-4 py-3">Action</th>
              <th scope="col" className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ev.heuristicFindings.map((h) => (
              <tr key={h.id}>
                <td className="px-4 py-3 align-top font-mono font-bold text-navy-900">{h.id}</td>
                <td className="px-4 py-3 align-top font-medium text-navy-900">{h.heuristic}</td>
                <td className="px-4 py-3 align-top text-slate-700">{h.issue}</td>
                <td className="whitespace-nowrap px-4 py-3 align-top text-slate-700">{severityLabel[h.severity]}</td>
                <td className="px-4 py-3 align-top text-slate-700">{h.fix}</td>
                <td className="px-4 py-3 align-top">
                  <Chip value={h.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SubHeading>Accessibility audit results (WCAG 2.1 AA)</SubHeading>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-mist text-xs uppercase tracking-wider text-slate-600">
            <tr>
              <th scope="col" className="px-5 py-3">Check</th>
              <th scope="col" className="px-5 py-3">Result</th>
              <th scope="col" className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ev.accessibilityResults.map((a) => (
              <tr key={a.check}>
                <th scope="row" className="px-5 py-3 align-top font-medium text-navy-900">{a.check}</th>
                <td className="px-5 py-3 align-top text-slate-700">{a.result}</td>
                <td className="px-5 py-3 align-top">
                  <Chip value={a.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-slate-600">WCAG 2.1 AA requires a contrast ratio of at least 4.5 : 1 for normal text.</p>

      <SubHeading>Cognitive walkthrough results</SubHeading>
      <p className="-mt-2 mb-4 text-sm text-slate-700">
        Task: <strong className="text-navy-900">{ev.walkthrough.task}</strong>
      </p>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-navy-900 text-xs uppercase tracking-wider text-slate-300">
            <tr>
              <th scope="col" className="px-4 py-3">Step</th>
              {ev.walkthrough.questions.map((q) => (
                <th key={q} scope="col" className="px-3 py-3 text-center">{q}</th>
              ))}
              <th scope="col" className="px-4 py-3">Notes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ev.walkthrough.steps.map((s, i) => (
              <tr key={s.step}>
                <th scope="row" className="px-4 py-3 align-top font-medium text-navy-900">
                  {i + 1}. {s.step}
                </th>
                {s.answers.map((a, j) => (
                  <td key={j} className="px-3 py-3 text-center align-top">
                    {a === 'Fixed' ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-accent-800">
                        <Wrench className="h-3.5 w-3.5" aria-hidden /> Fixed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                        <CircleCheck className="h-3.5 w-3.5" aria-hidden /> {a}
                      </span>
                    )}
                  </td>
                ))}
                <td className="px-4 py-3 align-top text-slate-700">{s.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <SubHeading>Usability testing</SubHeading>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <div className="card p-6">
            <h4 className="font-sans font-bold text-navy-900">Participants</h4>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-800">
              {ev.participants.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <ol className="mt-4 space-y-2">
            {ev.tasks.map((t) => (
              <li key={t.id} className="flex gap-3 rounded-xl border border-slate-200 p-4 text-sm text-slate-800">
                <span className="font-mono font-bold text-accent-700">{t.id}</span> {t.text}
              </li>
            ))}
          </ol>
        </div>
        <div className="card h-fit overflow-hidden">
          <table className="w-full text-left text-sm">
            <caption className="px-5 pt-5 text-left font-sans font-bold text-navy-900">Acceptance criteria</caption>
            <thead className="text-xs uppercase tracking-wider text-slate-600">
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

      <div className="mt-8 flex gap-3 rounded-2xl border-l-4 border-accent-600 bg-accent-50 p-6">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-700" aria-hidden />
        <div>
          <p className="text-sm font-bold uppercase tracking-wider text-accent-800">How findings improved the design</p>
          <p className="mt-2 text-navy-900">{ev.improvement}</p>
        </div>
      </div>
    </CsSection>
  );
}
