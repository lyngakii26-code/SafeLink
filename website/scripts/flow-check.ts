// Scripted checks of the FixMyHood prototype flows. Run: npm run check:flows
import { filterReports, initialState, reducer, type Action, type State } from '../src/prototype/state';
import { presetState, type PresetId } from '../src/prototype/presets';
import { detectPII } from '../src/prototype/data';

let failures = 0;
function assert(cond: unknown, msg: string) {
  if (!cond) {
    failures++;
    console.error('FAIL', msg);
  } else console.log('ok  ', msg);
}
const run = (s: State, actions: Action[]) => actions.reduce(reducer, s);
const find = (s: State, ref: string) => s.reports.find((r) => r.ref === ref)!;

// 1. Success path: retrospective safety report
const details: Action[] = [
  { type: 'startReport', kind: 'safety' },
  { type: 'updateDraft', patch: { sub: 'mugging' } },
  { type: 'nextStep' },
  { type: 'updateDraft', patch: { happeningNow: false, description: 'Two people took my phone near Gate B.', eventDay: 1, eventTime: '23:38' } },
  { type: 'nextStep' },
];
let s = run(initialState(), [...details, { type: 'useGps' }, { type: 'nextStep' }]);
assert(s.draft.step === 'review' && s.draft.area === 'gate-b', 'GPS resolves to the generalised area "Near Gate B" and reaches review');
s = reducer(s, { type: 'submit' });
const mine = find(s, 'FMH-1046');
assert(s.screen === 'confirm' && !!mine, 'report is received with reference FMH-1046');
assert(mine.status === 'submitted' && mine.mine && mine.following, 'initial status is Community-reported and the reporter follows it');
assert(mine.eventAt < mine.submittedAt && s.sim.now - mine.eventAt > 600, 'incident time (yesterday 23:38) is stored separately from submission time');

// 2. Validation keeps entered data
let v = run(initialState(), [{ type: 'startReport', kind: 'safety' }, { type: 'nextStep' }]);
assert(v.draft.step === 'what' && v.draft.errors.sub === 'errSub', 'cannot continue without choosing a category');
v = run(v, [{ type: 'updateDraft', patch: { sub: 'snatching' } }, { type: 'nextStep' }, { type: 'updateDraft', patch: { description: 'short' } }, { type: 'nextStep' }]);
assert(v.draft.errors.description && v.draft.errors.time && v.draft.description === 'short', 'missing details are flagged and the typed text is kept');
assert(v.draft.errors.time === 'errDay', 'the incident day must be chosen (heuristic finding H2)');
v = run(v, [{ type: 'updateDraft', patch: { description: 'Phone snatched at the stage.', eventDay: 0, eventTime: '23:00' } }, { type: 'nextStep' }]);
assert(v.draft.errors.time === 'errFuture' && v.draft.step === 'details', 'a future incident time is rejected');

// 3. Identifying details warning and removal
assert(detectPII('Call 0712345678 about this') && detectPII('a guy called Kevo') && !detectPII('Water off since morning'), 'PII detection flags phone numbers and names only');
let p = run(initialState(), [
  { type: 'startReport', kind: 'safety' },
  { type: 'updateDraft', patch: { sub: 'snatching' } },
  { type: 'nextStep' },
  { type: 'updateDraft', patch: { happeningNow: false, description: 'A guy called Kevo took it, call 0712345678', eventDay: 0, eventTime: '08:00' } },
  { type: 'nextStep' },
  { type: 'updateDraft', patch: { area: 'witeithie' } },
  { type: 'nextStep' },
  { type: 'submit' },
]);
assert(p.screen === 'report' && p.draft.piiWarned, 'submission pauses with a warning when text may identify someone');
p = reducer(p, { type: 'redactDraft' });
assert(!/Kevo|0712345678/.test(p.draft.description), 'Remove these details strips the name and phone number');

// 4. Duplicate prompt -> confirmation
let d = run(initialState(), [
  { type: 'startReport', kind: 'service' },
  { type: 'updateDraft', patch: { sub: 'water' } },
  { type: 'nextStep' },
  { type: 'updateDraft', patch: { description: 'No water in block B since Saturday.', eventDay: 1, eventTime: '06:00' } },
  { type: 'nextStep' },
  { type: 'updateDraft', patch: { area: 'highpoint' } },
  { type: 'nextStep' },
  { type: 'submit' },
]);
assert(d.draft.duplicateRef === 'FMH-1039', 'water shortage at Highpoint prompts the existing report FMH-1039');
d = reducer(d, { type: 'dupConfirm' });
assert(find(d, 'FMH-1039').confirmations === 7 && find(d, 'FMH-1039').following && d.reports.filter((r) => r.mine).length === 0, 'confirming adds a resident report and creates no duplicate');

// 5. Corroboration threshold
let c = run(initialState(), [
  { type: 'startReport', kind: 'safety' },
  { type: 'updateDraft', patch: { sub: 'hazard' } },
  { type: 'nextStep' },
  { type: 'updateDraft', patch: { happeningNow: false, description: 'Open drain next to the road.', eventDay: 0, eventTime: '07:00' } },
  { type: 'nextStep' },
  { type: 'updateDraft', patch: { area: 'container' } },
  { type: 'nextStep' },
  { type: 'submit' },
  { type: 'dupConfirm' },
]);
assert(find(c, 'FMH-1044').status === 'corroborated' && find(c, 'FMH-1044').confirmations === 5, 'the fifth independent resident report makes it Community-corroborated');
assert(find(initialState(), 'FMH-1035').status === 'submitted', 'four reports are not enough for corroboration');

// 6. Offline: saved, retry without duplicates, auto-send
let o = run(initialState(), [{ type: 'setOnline', online: false }, { type: 'setGps', available: false }, ...details, { type: 'useGps' }]);
assert(o.draft.area === undefined, 'with location denied, GPS does not set an area');
o = run(o, [{ type: 'updateDraft', patch: { area: 'gate-c' } }, { type: 'nextStep' }, { type: 'submit' }]);
assert(o.screen === 'offline' && o.outbox.length === 1, 'offline report is saved as Not sent yet');
const queued = o.outbox[0];
o = run(o, [{ type: 'retry' }, { type: 'retry' }]);
assert(o.outbox.length === 1 && o.toast?.text === '__stillOffline', 'retrying while offline keeps one saved copy');
o = run(o, [{ type: 'setOnline', online: true }, { type: 'flushOutbox' }]);
assert(o.outbox.length === 0 && o.screen === 'confirm' && o.reports.filter((r) => r.mine).length === 1, 'reconnecting sends the report once');
o = run({ ...o, outbox: [queued] }, [{ type: 'flushOutbox' }]);
assert(o.reports.filter((r) => r.mine).length === 1, 'a repeated send of the same draft is ignored (idempotent)');

// 7. Emergency guidance
const e = run(initialState(), [{ type: 'startReport', kind: 'safety' }, { type: 'updateDraft', patch: { sub: 'mugging' } }, { type: 'nextStep' }, { type: 'updateDraft', patch: { happeningNow: true } }]);
assert(e.overlay === 'emergency', 'answering "happening now" shows emergency guidance');

// 8. Moderation
let m = run(initialState(), [{ type: 'modApprove', ref: 'FMH-1045' }]);
const r1045 = find(m, 'FMH-1045');
assert(!r1045.piiPending && !/Kevo|plot 12/.test(r1045.description), 'moderator approval publishes a redacted summary');
m = run(s, [{ type: 'modConfirm', ref: 'FMH-1046', source: 'JKUAT campus security' }]);
assert(find(m, 'FMH-1046').status === 'confirmed' && m.toast?.text === '__status:FMH-1046:confirmed', 'official confirmation notifies the reporter');
m = run(d, [{ type: 'modRestrict', ref: 'FMH-1042' }]);
assert(!filterReports(m).some((r) => r.ref === 'FMH-1042'), 'removed reports disappear from public views');
m = run(initialState(), [{ type: 'flag', ref: 'FMH-1042', reason: 'Outdated' }]);
assert(find(m, 'FMH-1042').flags.includes('Outdated'), 'residents can flag a report for moderator review');

// 9. Discovery filters and low-data mode
let f = run(initialState(), [{ type: 'setFilters', filters: { kind: 'service', range: '30d' } }]);
assert(filterReports(f).every((r) => r.kind === 'service') && filterReports(f).length > 0, 'category filter shows only service disruptions');
f = run(f, [{ type: 'setFilters', filters: { kind: 'all', area: 'gachororo' } }]);
assert(filterReports(f).every((r) => r.area === 'gachororo'), 'area filter shows only that area');
f = run(initialState(), [{ type: 'setFilters', filters: { range: '24h' } }]);
assert(filterReports(f).every((r) => f.sim.now - r.submittedAt <= 1440), 'time filter limits results to the last 24 hours');
f = run(initialState(), [{ type: 'toggleLowData' }]);
assert(f.sim.lowData && f.filters.view === 'list', 'low-data mode switches discovery to the list');

// 10. Back keeps answers
const b = run(initialState(), [...details, { type: 'back' }]);
assert(b.draft.step === 'details' && b.draft.description.includes('Gate B'), 'Back returns a step and keeps answers');

// 11. Presets
const expected: Record<PresetId, string> = {
  home: 'home', discover: 'discover', details: 'report', where: 'report', review: 'report', confirm: 'confirm', offline: 'offline', detail: 'detail', emergency: 'report',
};
for (const [id, screen] of Object.entries(expected)) assert(presetState(id as PresetId).screen === screen, `preset "${id}" opens the ${screen} screen`);

console.log(failures ? `\n${failures} check(s) failed` : '\nAll flow checks passed');
if (failures) throw new Error('flow checks failed');
