import type { LucideIcon } from 'lucide-react';
import {
  BadgeCheck,
  CheckCircle2,
  CircleDot,
  Construction,
  Droplets,
  EyeOff,
  Footprints,
  Smartphone,
  Trash2,
  Users,
  Wifi,
  Zap,
  ShieldAlert,
} from 'lucide-react';
import type { Lang } from './i18n';

export type Kind = 'safety' | 'service';
export type SubId = 'mugging' | 'snatching' | 'unsafe_route' | 'hazard' | 'water' | 'power' | 'waste' | 'network';
export type AreaId = 'gate-b' | 'gate-c' | 'gachororo' | 'highpoint' | 'juja-south' | 'container' | 'witeithie' | 'campus';
export type SourceType = 'firsthand' | 'witnessed' | 'relayed';
export type Status = 'submitted' | 'corroborated' | 'confirmed' | 'resolved' | 'restricted';

type L = Record<Lang, string>;

export interface Sub {
  id: SubId;
  kind: Kind;
  icon: LucideIcon;
  label: L;
}

export const subs: Sub[] = [
  { id: 'mugging', kind: 'safety', icon: ShieldAlert, label: { en: 'Mugging or robbery', sw: 'Uporaji au wizi wa nguvu' } },
  { id: 'snatching', kind: 'safety', icon: Smartphone, label: { en: 'Phone or bag snatching', sw: 'Kunyang’anywa simu au mkoba' } },
  { id: 'unsafe_route', kind: 'safety', icon: Footprints, label: { en: 'Unsafe or unlit route', sw: 'Njia hatari au isiyo na taa' } },
  { id: 'hazard', kind: 'safety', icon: Construction, label: { en: 'Open drain or damaged road', sw: 'Mtaro wazi au barabara mbovu' } },
  { id: 'water', kind: 'service', icon: Droplets, label: { en: 'Water shortage', sw: 'Ukosefu wa maji' } },
  { id: 'power', kind: 'service', icon: Zap, label: { en: 'Electricity interruption', sw: 'Kukatika kwa umeme' } },
  { id: 'waste', kind: 'service', icon: Trash2, label: { en: 'Waste collection disruption', sw: 'Taka hazijazolewa' } },
  { id: 'network', kind: 'service', icon: Wifi, label: { en: 'Mobile network outage', sw: 'Mtandao wa simu umekatika' } },
];
export const subById = (id: SubId) => subs.find((s) => s.id === id)!;

export const kindLabel: Record<Kind, L> = {
  safety: { en: 'Community safety', sw: 'Usalama wa jamii' },
  service: { en: 'Service disruption', sw: 'Huduma iliyokatika' },
};

export interface Area {
  id: AreaId;
  label: L;
  x: number;
  y: number;
}

/** Generalised public areas. Map coordinates are schematic, not real positions. */
export const areas: Area[] = [
  { id: 'gate-b', label: { en: 'Near Gate B', sw: 'Karibu na Gate B' }, x: 95, y: 80 },
  { id: 'gate-c', label: { en: 'Near Gate C', sw: 'Karibu na Gate C' }, x: 170, y: 55 },
  { id: 'gachororo', label: { en: 'Gachororo', sw: 'Gachororo' }, x: 235, y: 95 },
  { id: 'highpoint', label: { en: 'Highpoint', sw: 'Highpoint' }, x: 80, y: 120 },
  { id: 'container', label: { en: 'Container area', sw: 'Eneo la Container' }, x: 180, y: 140 },
  { id: 'juja-south', label: { en: 'Juja South', sw: 'Juja Kusini' }, x: 120, y: 190 },
  { id: 'witeithie', label: { en: 'Witeithie', sw: 'Witeithie' }, x: 250, y: 185 },
  { id: 'campus', label: { en: 'JKUAT Main Campus', sw: 'JKUAT Main Campus' }, x: 55, y: 50 },
];
export const areaById = (id: AreaId) => areas.find((a) => a.id === id)!;

/** What the simulated GPS resolves to. Only the generalised area is ever shown publicly. */
export const gpsAreaId: AreaId = 'gate-b';

export const sourceLabel: Record<SourceType, L> = {
  firsthand: { en: 'Firsthand', sw: 'Nilihusika mwenyewe' },
  witnessed: { en: 'Witnessed', sw: 'Nilishuhudia' },
  relayed: { en: 'Relayed from someone else', sw: 'Niliambiwa na mtu mwingine' },
};

export interface StatusMeta {
  icon: LucideIcon;
  label: L;
  explain: L;
  tone: string;
}

export const statusMeta: Record<Status, StatusMeta> = {
  submitted: {
    icon: CircleDot,
    label: { en: 'Community-reported · unverified', sw: 'Imeripotiwa na jamii · haijathibitishwa' },
    explain: {
      en: 'One resident reported this. Nobody has confirmed it yet.',
      sw: 'Mkazi mmoja aliripoti hili. Bado halijathibitishwa.',
    },
    tone: 'bg-slate-100 text-slate-800',
  },
  corroborated: {
    icon: Users,
    label: { en: 'Community-corroborated', sw: 'Limeungwa mkono na jamii' },
    explain: {
      en: 'Five or more residents have independently reported the same thing in this area. This is still not an official confirmation.',
      sw: 'Wakazi watano au zaidi wameripoti jambo hilo hilo katika eneo hili. Bado si uthibitisho rasmi.',
    },
    tone: 'bg-accent-50 text-accent-800',
  },
  confirmed: {
    icon: BadgeCheck,
    label: { en: 'Officially confirmed', sw: 'Limethibitishwa rasmi' },
    explain: {
      en: 'A named official source, such as the estate office or the water provider, has confirmed this.',
      sw: 'Chanzo rasmi kilichotajwa, kama ofisi ya estate au mtoa huduma ya maji, kimethibitisha.',
    },
    tone: 'bg-amber-50 text-amber-900',
  },
  resolved: {
    icon: CheckCircle2,
    label: { en: 'Resolved · update received', sw: 'Limetatuliwa · taarifa imepokelewa' },
    explain: {
      en: 'An update says the service is restored or the concern is no longer current.',
      sw: 'Taarifa inasema huduma imerejea au tatizo halipo tena.',
    },
    tone: 'bg-emerald-50 text-emerald-900',
  },
  restricted: {
    icon: EyeOff,
    label: { en: 'Removed', sw: 'Limeondolewa' },
    explain: {
      en: 'This report was hidden because it broke the privacy or content rules.',
      sw: 'Ripoti hii ilifichwa kwa sababu ilivunja sheria za faragha au maudhui.',
    },
    tone: 'bg-red-50 text-red-800',
  },
};

export const officialSources = ['Highpoint estate caretaker', 'Juja water provider', 'Kenya Power customer care', 'JKUAT campus security'];

export const emergencyContacts: { label: L; number: string }[] = [
  { label: { en: 'Police, fire and ambulance', sw: 'Polisi, zimamoto na ambulensi' }, number: '999 / 112' },
  { label: { en: 'JKUAT campus security', sw: 'Ulinzi wa JKUAT' }, number: 'Campus security desk' },
];

/** Flags text that may identify a person or a home, so the reporter can edit it before it goes public. */
export function detectPII(text: string): boolean {
  return (
    /(\+254\s?|\b0)7\d{2}\s?\d{3}\s?\d{3}\b/.test(text) ||
    /\b(named|called|his name|her name|jina lake|anaitwa)\b/i.test(text) ||
    /\b(house|plot|room|nyumba|chumba)\s*(no\.?|number|nambari)?\s*\d+/i.test(text)
  );
}

export function redactPII(text: string): string {
  return text
    .replace(/(\+254\s?|\b0)7\d{2}\s?\d{3}\s?\d{3}\b/g, '[number removed]')
    .replace(/\b(named|called|his name is|her name is|anaitwa|jina lake ni)\s+\w+/gi, '[name removed]')
    .replace(/\b(house|plot|room|nyumba|chumba)\s*(no\.?|number|nambari)?\s*\d+/gi, '[address removed]');
}
