import type { Lang } from './i18n';
import {
  detectPII,
  gpsAreaId,
  redactPII,
  type AreaId,
  type Kind,
  type SourceType,
  type Status,
  type SubId,
  subById,
} from './data';

/** Moderation rule 5: independent residents needed before a report is community-corroborated. */
export const CORROBORATION_THRESHOLD = 5;

/** Simulated clock: minutes since Monday 00:00 of the demo week. */
export const START_NOW = 6 * 1440 + 10 * 60; // Sunday 10:00
const at = (day: number, h: number, m = 0) => day * 1440 + h * 60 + m; // day 0 = Monday

export type ScreenId = 'home' | 'discover' | 'report' | 'confirm' | 'offline' | 'detail' | 'mine';
export type Step = 'what' | 'details' | 'where' | 'review';
export const STEPS: Step[] = ['what', 'details', 'where', 'review'];
export type Overlay = 'none' | 'emergency' | 'help' | 'flag';
export type Range = '24h' | '7d' | '30d';

export interface HistoryItem {
  status: Status;
  at: number;
  note: string;
}

export interface Report {
  ref: string;
  clientId: string;
  kind: Kind;
  sub: SubId;
  description: string;
  voice: boolean;
  /** Original text before moderation. Restricted: moderators only. */
  rawDescription?: string;
  piiPending: boolean;
  eventAt: number;
  ongoing: boolean;
  submittedAt: number;
  area: AreaId;
  source: SourceType;
  status: Status;
  history: HistoryItem[];
  confirmations: number;
  officialSource?: string;
  mine: boolean;
  following: boolean;
  flags: string[];
  possibleDuplicateOf?: string;
}

export interface Draft {
  clientId: string;
  step: Step;
  kind?: Kind;
  sub?: SubId;
  description: string;
  voice: boolean;
  happeningNow?: boolean;
  eventDay?: number; // 0 = today, 1 = yesterday ... Must be chosen (heuristic finding H2).
  eventTime: string; // HH:MM
  ongoing: boolean;
  source: SourceType;
  area?: AreaId;
  usedGps: boolean;
  errors: Partial<Record<'sub' | 'description' | 'time' | 'area', string>>;
  piiWarned: boolean;
  duplicateRef?: string;
}

export interface OutboxItem {
  draft: Draft;
  queuedAt: number;
  attempts: number;
}

export interface Filters {
  kind: 'all' | Kind;
  area: 'all' | AreaId;
  range: Range;
  view: 'map' | 'list';
}

export interface Sim {
  lang: Lang;
  largeText: boolean;
  lowData: boolean;
  online: boolean;
  gpsAvailable: boolean;
  now: number;
}

export interface Toast {
  id: number;
  text: string;
  tone: 'info' | 'success' | 'warning';
}

export interface State {
  sim: Sim;
  screen: ScreenId;
  draft: Draft;
  reports: Report[];
  outbox: OutboxItem[];
  counter: number;
  filters: Filters;
  lastRef?: string;
  lastAction?: 'new' | 'confirm';
  selectedRef?: string;
  overlay: Overlay;
  toast?: Toast;
  helpSent: boolean;
}

let clientSeq = 1;
const newClientId = () => `c-${Date.now().toString(36)}-${clientSeq++}`;

export const emptyDraft = (): Draft => ({
  clientId: newClientId(),
  step: 'what',
  description: '',
  voice: false,
  eventDay: undefined,
  eventTime: '',
  ongoing: true,
  source: 'firsthand',
  usedGps: false,
  errors: {},
  piiWarned: false,
});

function seed(
  ref: string,
  sub: SubId,
  area: AreaId,
  description: string,
  eventAt: number,
  submittedAt: number,
  source: SourceType,
  confirmations: number,
  extra: Partial<Report> = {},
): Report {
  const kind = subById(sub).kind;
  const history: HistoryItem[] = [{ status: 'submitted', at: submittedAt, note: 'Received by FixMyHood' }];
  let status: Status = 'submitted';
  if (confirmations >= CORROBORATION_THRESHOLD) {
    status = 'corroborated';
    history.push({ status, at: submittedAt + 90, note: 'Linked with independent resident reports' });
  }
  const r: Report = {
    ref,
    clientId: ref,
    kind,
    sub,
    description,
    voice: false,
    piiPending: false,
    eventAt,
    ongoing: kind === 'service',
    submittedAt,
    area,
    source,
    status,
    history,
    confirmations,
    mine: false,
    following: false,
    flags: [],
    ...extra,
  };
  if (extra.officialSource) {
    r.status = 'confirmed';
    r.history.push({ status: 'confirmed', at: submittedAt + 300, note: `Confirmed by ${extra.officialSource}` });
  }
  if (extra.status === 'resolved') {
    r.status = 'resolved';
    r.ongoing = false;
    r.history.push({ status: 'resolved', at: submittedAt + 1200, note: 'Service restored' });
  }
  return r;
}

export function seedReports(): Report[] {
  return [
    seed('FMH-1042', 'mugging', 'gachororo', 'Reported mugging on the path near Gachororo stage. Phone and wallet taken. Reporter unhurt.', at(5, 23, 38), at(6, 8, 5), 'firsthand', 1),
    seed('FMH-1039', 'water', 'highpoint', 'No water in several Highpoint hostel blocks since Saturday morning.', at(5, 6), at(5, 7, 10), 'firsthand', 6),
    seed('FMH-1035', 'unsafe_route', 'gate-c', 'Footpath from Gate C towards the hostels is completely dark after 7 pm.', at(4, 21), at(4, 22, 15), 'witnessed', 4),
    seed('FMH-1044', 'hazard', 'container', 'Open drain beside the road at the Container area, hard to see at night.', at(6, 7, 30), at(6, 7, 50), 'witnessed', 4, { ongoing: true }),
    seed('FMH-1031', 'power', 'juja-south', 'Power out across Juja South estates since Thursday evening.', at(3, 18), at(3, 18, 40), 'firsthand', 5, {
      officialSource: 'Kenya Power customer care',
      status: 'resolved',
    }),
    seed('FMH-1028', 'snatching', 'witeithie', 'Phone snatched near the Witeithie footbridge in the evening.', at(1, 19, 40), at(1, 20), 'relayed', 1, {
      flags: ['Outdated'],
    }),
    seed('FMH-1045', 'snatching', 'campus', '', at(6, 9, 10), at(6, 9, 25), 'firsthand', 1, {
      piiPending: true,
      rawDescription: 'A guy called Kevo from plot 12 snatched my phone outside the library.',
    }),
  ];
}

export function initialState(lang: Lang = 'en'): State {
  return {
    sim: { lang, largeText: false, lowData: false, online: true, gpsAvailable: true, now: START_NOW },
    screen: 'home',
    draft: emptyDraft(),
    reports: seedReports(),
    outbox: [],
    counter: 1046,
    filters: { kind: 'all', area: 'all', range: '7d', view: 'map' },
    overlay: 'none',
    helpSent: false,
  };
}

export type Action =
  | { type: 'go'; screen: ScreenId; ref?: string }
  | { type: 'setLang'; lang: Lang }
  | { type: 'toggleLargeText' }
  | { type: 'toggleLowData' }
  | { type: 'setOnline'; online: boolean }
  | { type: 'setGps'; available: boolean }
  | { type: 'setFilters'; filters: Partial<Filters> }
  | { type: 'startReport'; kind?: Kind }
  | { type: 'updateDraft'; patch: Partial<Draft> }
  | { type: 'nextStep' }
  | { type: 'gotoStep'; step: Step }
  | { type: 'back' }
  | { type: 'useGps' }
  | { type: 'redactDraft' }
  | { type: 'submit' }
  | { type: 'dupConfirm' }
  | { type: 'dupNew' }
  | { type: 'retry' }
  | { type: 'flushOutbox' }
  | { type: 'follow'; ref: string }
  | { type: 'flag'; ref: string; reason: string }
  | { type: 'overlay'; overlay: Overlay }
  | { type: 'sendHelp' }
  | { type: 'advanceClock'; minutes: number }
  | { type: 'modApprove'; ref: string }
  | { type: 'modConfirm'; ref: string; source: string }
  | { type: 'modResolve'; ref: string }
  | { type: 'modRestrict'; ref: string }
  | { type: 'modMerge'; ref: string }
  | { type: 'modClearFlags'; ref: string }
  | { type: 'toast'; text: string; tone?: Toast['tone'] }
  | { type: 'dismissToast' }
  | { type: 'reset' }
  | { type: 'load'; state: State };

let toastId = 1;
const mkToast = (text: string, tone: Toast['tone'] = 'info'): Toast => ({ id: toastId++, text, tone });

/* ---------- helpers ---------- */

export function eventMinutes(d: Pick<Draft, 'eventDay' | 'eventTime'>, now: number): number | undefined {
  const m = /^(\d{1,2}):(\d{2})$/.exec(d.eventTime);
  if (!m || d.eventDay === undefined) return undefined;
  const h = Number(m[1]);
  const min = Number(m[2]);
  if (h > 23 || min > 59) return undefined;
  const dayStart = Math.floor(now / 1440) * 1440 - d.eventDay * 1440;
  return dayStart + h * 60 + min;
}

export function validateStep(d: Draft, now: number): Draft['errors'] {
  const e: Draft['errors'] = {};
  if (d.step === 'what' && !d.sub) e.sub = 'errSub';
  if (d.step === 'details') {
    if (!d.voice && d.description.trim().length < 10) e.description = 'errDesc';
    const t = eventMinutes(d, now);
    if (d.eventDay === undefined) e.time = 'errDay';
    else if (t === undefined) e.time = 'errTime';
    else if (t > now) e.time = 'errFuture';
  }
  if (d.step === 'where' && !d.area) e.area = 'errArea';
  return e;
}

export const isPublic = (r: Report) => r.status !== 'restricted';

export function findDuplicate(state: State, d: Draft): Report | undefined {
  return state.reports.find(
    (r) => r.sub === d.sub && r.area === d.area && !r.mine && r.status !== 'resolved' && r.status !== 'restricted',
  );
}

export function filterReports(state: State): Report[] {
  const { kind, area, range } = state.filters;
  const span = range === '24h' ? 1440 : range === '7d' ? 7 * 1440 : 30 * 1440;
  return state.reports
    .filter(isPublic)
    .filter((r) => kind === 'all' || r.kind === kind)
    .filter((r) => area === 'all' || r.area === area)
    .filter((r) => state.sim.now - r.submittedAt <= span)
    .sort((a, b) => b.submittedAt - a.submittedAt);
}

function withStatus(r: Report, status: Status, now: number, note: string): Report {
  if (r.status === status) return r;
  return { ...r, status, history: [...r.history, { status, at: now, note }] };
}

function notifyIfFollowed(prev: Report | undefined, next: Report, state: State): Toast | undefined {
  if (!prev || prev.status === next.status || !(next.mine || next.following)) return state.toast;
  return mkToast(`__status:${next.ref}:${next.status}`, 'info');
}

function updateReport(state: State, ref: string, fn: (r: Report) => Report): State {
  const prev = state.reports.find((r) => r.ref === ref);
  if (!prev) return state;
  const next = fn(prev);
  return {
    ...state,
    reports: state.reports.map((r) => (r.ref === ref ? next : r)),
    toast: notifyIfFollowed(prev, next, state),
  };
}

function addConfirmation(state: State, ref: string): State {
  return updateReport(state, ref, (r) => {
    let n: Report = { ...r, confirmations: r.confirmations + 1, following: true };
    if (n.confirmations >= CORROBORATION_THRESHOLD && n.status === 'submitted') {
      n = withStatus(n, 'corroborated', state.sim.now, 'Linked with independent resident reports');
    }
    return n;
  });
}

function createReport(state: State, d: Draft, submittedAt: number): { state: State; ref: string } {
  const existing = state.reports.find((r) => r.clientId === d.clientId);
  if (existing) return { state, ref: existing.ref }; // idempotent retry: never duplicate
  const ref = `FMH-${state.counter}`;
  const pii = detectPII(d.description);
  const report: Report = {
    ref,
    clientId: d.clientId,
    kind: d.kind!,
    sub: d.sub!,
    description: pii ? '' : d.description.trim(),
    rawDescription: pii ? d.description.trim() : undefined,
    voice: d.voice,
    piiPending: pii || d.voice,
    eventAt: eventMinutes(d, submittedAt) ?? submittedAt,
    ongoing: d.kind === 'service' ? d.ongoing : false,
    submittedAt,
    area: d.area!,
    source: d.source,
    status: 'submitted',
    history: [{ status: 'submitted', at: submittedAt, note: 'Received by FixMyHood' }],
    confirmations: 1,
    mine: true,
    following: true,
    flags: [],
    possibleDuplicateOf: d.duplicateRef,
  };
  return { state: { ...state, reports: [report, ...state.reports], counter: state.counter + 1 }, ref };
}

function finalize(state: State): State {
  const d = state.draft;
  if (!state.sim.online) {
    const already = state.outbox.some((o) => o.draft.clientId === d.clientId);
    return {
      ...state,
      outbox: already ? state.outbox : [...state.outbox, { draft: d, queuedAt: state.sim.now, attempts: 1 }],
      draft: emptyDraft(),
      screen: 'offline',
    };
  }
  const res = createReport(state, d, state.sim.now);
  return { ...res.state, draft: emptyDraft(), screen: 'confirm', lastRef: res.ref, lastAction: 'new', selectedRef: res.ref };
}

/* ---------- reducer ---------- */

export function reducer(state: State, action: Action): State {
  const now = state.sim.now;
  switch (action.type) {
    case 'go':
      return { ...state, screen: action.screen, selectedRef: action.ref ?? state.selectedRef, overlay: 'none' };
    case 'setLang':
      return { ...state, sim: { ...state.sim, lang: action.lang } };
    case 'toggleLargeText':
      return { ...state, sim: { ...state.sim, largeText: !state.sim.largeText } };
    case 'toggleLowData': {
      const lowData = !state.sim.lowData;
      return { ...state, sim: { ...state.sim, lowData }, filters: { ...state.filters, view: lowData ? 'list' : state.filters.view } };
    }
    case 'setOnline':
      return { ...state, sim: { ...state.sim, online: action.online } };
    case 'setGps':
      return { ...state, sim: { ...state.sim, gpsAvailable: action.available } };
    case 'setFilters':
      return { ...state, filters: { ...state.filters, ...action.filters } };
    case 'startReport':
      return { ...state, draft: { ...emptyDraft(), kind: action.kind ?? 'safety' }, screen: 'report', overlay: 'none' };
    case 'updateDraft': {
      const patch = action.patch;
      const draft = { ...state.draft, ...patch };
      const cleared = { ...draft.errors };
      (Object.keys(patch) as (keyof Draft)[]).forEach((k) => {
        if (k === 'sub') delete cleared.sub;
        if (k === 'description' || k === 'voice') delete cleared.description;
        if (k === 'eventTime' || k === 'eventDay') delete cleared.time;
        if (k === 'area') delete cleared.area;
      });
      if ('description' in patch) draft.piiWarned = false;
      const next = { ...state, draft: { ...draft, errors: cleared } };
      if (patch.happeningNow === true) return { ...next, overlay: 'emergency' };
      return next;
    }
    case 'nextStep': {
      const errors = validateStep(state.draft, now);
      if (Object.keys(errors).length) return { ...state, draft: { ...state.draft, errors } };
      const i = STEPS.indexOf(state.draft.step);
      return { ...state, draft: { ...state.draft, errors: {}, step: STEPS[Math.min(i + 1, STEPS.length - 1)] } };
    }
    case 'gotoStep':
      return { ...state, draft: { ...state.draft, step: action.step, errors: {}, duplicateRef: undefined } };
    case 'back': {
      if (state.screen === 'report') {
        const i = STEPS.indexOf(state.draft.step);
        if (i <= 0) return { ...state, screen: 'home' };
        return { ...state, draft: { ...state.draft, step: STEPS[i - 1], errors: {}, duplicateRef: undefined } };
      }
      if (state.screen === 'detail') return { ...state, screen: 'discover' };
      return { ...state, screen: 'home' };
    }
    case 'useGps':
      if (!state.sim.gpsAvailable) return { ...state, draft: { ...state.draft, usedGps: false } };
      return reducer({ ...state, draft: { ...state.draft, usedGps: true } }, { type: 'updateDraft', patch: { area: gpsAreaId } });
    case 'redactDraft':
      return { ...state, draft: { ...state.draft, description: redactPII(state.draft.description), piiWarned: false } };
    case 'submit': {
      const d = state.draft;
      if (detectPII(d.description) && !d.piiWarned) return { ...state, draft: { ...d, piiWarned: true } };
      if (!d.duplicateRef) {
        const dup = findDuplicate(state, d);
        if (dup) return { ...state, draft: { ...d, duplicateRef: dup.ref } };
      }
      return finalize(state);
    }
    case 'dupNew':
      return finalize(state);
    case 'dupConfirm': {
      const ref = state.draft.duplicateRef!;
      const next = addConfirmation(state, ref);
      return { ...next, draft: emptyDraft(), screen: 'confirm', lastRef: ref, lastAction: 'confirm', selectedRef: ref };
    }
    case 'retry':
      if (!state.sim.online) {
        return {
          ...state,
          outbox: state.outbox.map((o) => ({ ...o, attempts: o.attempts + 1 })),
          toast: mkToast('__stillOffline', 'warning'),
        };
      }
      return reducer(state, { type: 'flushOutbox' });
    case 'flushOutbox': {
      if (!state.outbox.length || !state.sim.online) return state;
      let next: State = { ...state, outbox: [] };
      let last = state.lastRef;
      for (const item of state.outbox) {
        const res = createReport(next, item.draft, item.queuedAt);
        next = res.state;
        last = res.ref;
      }
      return {
        ...next,
        lastRef: last,
        lastAction: 'new',
        selectedRef: last,
        screen: state.screen === 'offline' ? 'confirm' : state.screen,
        toast: mkToast(`__outboxSent:${last}`, 'success'),
      };
    }
    case 'follow':
      return { ...state, reports: state.reports.map((r) => (r.ref === action.ref ? { ...r, following: !r.following } : r)) };
    case 'flag':
      return {
        ...state,
        overlay: 'none',
        reports: state.reports.map((r) => (r.ref === action.ref ? { ...r, flags: [...r.flags, action.reason] } : r)),
        toast: mkToast('__flagThanks', 'success'),
      };
    case 'overlay':
      return { ...state, overlay: action.overlay, helpSent: action.overlay === 'help' ? false : state.helpSent };
    case 'sendHelp':
      return { ...state, helpSent: true };
    case 'advanceClock':
      return { ...state, sim: { ...state.sim, now: now + action.minutes } };
    case 'modApprove':
      return updateReport(state, action.ref, (r) => ({
        ...r,
        piiPending: false,
        description: r.voice && !r.rawDescription ? 'Voice note summarised by a moderator.' : redactPII(r.rawDescription ?? r.description),
        history: [...r.history, { status: r.status, at: now, note: 'Identifying details removed by a moderator' }],
      }));
    case 'modConfirm':
      return updateReport(state, action.ref, (r) => withStatus({ ...r, officialSource: action.source }, 'confirmed', now, `Confirmed by ${action.source}`));
    case 'modResolve':
      return updateReport(state, action.ref, (r) => withStatus({ ...r, ongoing: false }, 'resolved', now, 'Update received: no longer current'));
    case 'modRestrict':
      return updateReport(state, action.ref, (r) => withStatus(r, 'restricted', now, 'Removed for breaking privacy or content rules'));
    case 'modMerge': {
      const src = state.reports.find((r) => r.ref === action.ref);
      if (!src?.possibleDuplicateOf) return state;
      const target = src.possibleDuplicateOf;
      let next = updateReport(state, action.ref, (r) =>
        withStatus({ ...r, possibleDuplicateOf: undefined }, 'restricted', now, `Merged into ${target}`),
      );
      next = addConfirmation(next, target);
      return next;
    }
    case 'modClearFlags':
      return { ...state, reports: state.reports.map((r) => (r.ref === action.ref ? { ...r, flags: [] } : r)) };
    case 'toast':
      return { ...state, toast: mkToast(action.text, action.tone) };
    case 'dismissToast':
      return { ...state, toast: undefined };
    case 'reset':
      return initialState(state.sim.lang);
    case 'load':
      return action.state;
    default:
      return state;
  }
}

/* ---------- formatting ---------- */

const DAYS: Record<Lang, string[]> = {
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  sw: ['Jtt', 'Jnn', 'Jtn', 'Alh', 'Ijm', 'Jms', 'Jpl'],
};

export function formatAt(min: number, lang: Lang): string {
  const day = ((Math.floor(min / 1440) % 7) + 7) % 7;
  const h = Math.floor((((min % 1440) + 1440) % 1440) / 60);
  const m = (((min % 60) + 60) % 60);
  return `${DAYS[lang][day]} ${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function moderationQueue(state: State) {
  return state.reports.filter((r) => r.status !== 'restricted' && (r.piiPending || r.flags.length > 0 || !!r.possibleDuplicateOf || r.status !== 'resolved'));
}
