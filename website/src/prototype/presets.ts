import type { Lang } from './i18n';
import { initialState, reducer, type Action, type State } from './state';

export type PresetId = 'home' | 'discover' | 'details' | 'where' | 'review' | 'confirm' | 'offline' | 'detail' | 'emergency';

const run = (actions: Action[], lang: Lang): State => {
  const s = actions.reduce(reducer, initialState(lang));
  return { ...s, toast: undefined };
};

const toDetails: Action[] = [
  { type: 'startReport', kind: 'safety' },
  { type: 'updateDraft', patch: { sub: 'mugging' } },
  { type: 'nextStep' },
];
const filledDetails: Action[] = [
  ...toDetails,
  {
    type: 'updateDraft',
    patch: { happeningNow: false, description: 'Two people took my phone on the path near Gate C. I was not hurt.', eventDay: 1, eventTime: '23:38' },
  },
];
const toWhere: Action[] = [...filledDetails, { type: 'nextStep' }];
const toReview: Action[] = [...toWhere, { type: 'useGps' }, { type: 'nextStep' }];

/** Deterministic states for jumping to a screen and for static previews on the website. */
export function presetState(id: PresetId, lang: Lang = 'en'): State {
  switch (id) {
    case 'home':
      return run([], lang);
    case 'discover':
      return run([{ type: 'go', screen: 'discover' }], lang);
    case 'details':
      return run(filledDetails, lang);
    case 'where':
      return run(toWhere, lang);
    case 'review':
      return run(toReview, lang);
    case 'confirm':
      return run([...toReview, { type: 'submit' }], lang);
    case 'offline':
      return run([{ type: 'setOnline', online: false }, ...toReview, { type: 'submit' }], lang);
    case 'detail':
      return run([{ type: 'go', screen: 'detail', ref: 'FMH-1039' }], lang);
    case 'emergency':
      return run([...toDetails, { type: 'updateDraft', patch: { happeningNow: true } }], lang);
  }
}
