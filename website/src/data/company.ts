import type { LucideIcon } from 'lucide-react';
import {
  CreditCard,
  Lightbulb,
  MapPinned,
  ShoppingBasket,
  Stethoscope,
  Search,
  PenTool,
  FlaskConical,
  Layers,
} from 'lucide-react';

export const company = {
  name: 'SafeLink Technologies',
  short: 'SafeLink',
  email: 'hello@safelinktech.co.ke',
  location: 'Nairobi, Kenya',
  hours: 'Monday to Friday, 8:00 to 17:00 EAT',
};

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/work', label: 'Work' },
  { to: '/work/fixmyhood', label: 'Case Study' },
  { to: '/about', label: 'About' },
  { to: '/team', label: 'Team' },
  { to: '/contact', label: 'Contact' },
];

export interface Project {
  slug: string;
  name: string;
  sector: string;
  summary: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
  featured?: boolean;
  year: string;
  gradient: string;
  image: { src: string; alt: string; credit: string; creditUrl: string; position?: string };
  challenge?: string;
  approach?: string[];
  highlights?: string[];
}

export const projects: Project[] = [
  {
    slug: 'fixmyhood',
    name: 'FixMyHood',
    sector: 'Community safety and local services',
    summary: 'Neighbourhood awareness and reporting for Juja residents around JKUAT Main Campus.',
    description:
      'A privacy-first platform where residents report, discover and follow community safety concerns and local service disruptions, with clear times, generalised locations and transparent credibility labels.',
    tags: ['User research', 'Interaction design', 'Prototype', 'Evaluation'],
    icon: MapPinned,
    featured: true,
    year: '2026',
    gradient: 'from-accent-500 to-navy-700',
    image: {
      src: '/projects/fixmyhood.jpg',
      alt: 'Residents walking along a busy neighbourhood street in Kenya',
      credit: 'Nicholas Gray',
      creditUrl: 'https://unsplash.com/photos/cJezwjFlJqc',
    },
  },
  {
    slug: 'campuspay',
    name: 'CampusPay',
    sector: 'Education',
    summary: 'Student fee payment and clearance platform.',
    description:
      'One place for students to see what they owe, pay by mobile money, and track clearance across finance, library and departments.',
    tags: ['Service design', 'Mobile money', 'Dashboard'],
    icon: CreditCard,
    year: '2025',
    gradient: 'from-sky-500 to-indigo-700',
    image: {
      src: '/projects/campuspay.jpg',
      alt: 'A student using a smartphone beside a laptop on campus',
      credit: 'Kojo Kwarteng',
      creditUrl: 'https://unsplash.com/photos/y-jrjUKYOsc',
      position: 'center 40%',
    },
    challenge:
      'Students queue at finance offices to confirm payments made by mobile money, then visit several departments to collect clearance stamps at the end of each semester.',
    approach: [
      'Mapped the clearance journey across finance, library, hostels and academic departments',
      'Designed a single balance view that reconciles mobile-money payments automatically',
      'Replaced paper stamps with a digital clearance checklist that each office signs off',
    ],
    highlights: ['Live balance and payment history', 'Digital clearance checklist', 'Downloadable receipts and clearance letter'],
  },
  {
    slug: 'medibook',
    name: 'MediBook',
    sector: 'Local health services',
    summary: 'Simple clinic appointment booking system.',
    description:
      'Book, reschedule and get reminders for clinic visits by web or SMS, and help reception teams manage daily queues.',
    tags: ['Booking flows', 'SMS reminders', 'Accessibility'],
    icon: Stethoscope,
    year: '2025',
    gradient: 'from-teal-500 to-cyan-800',
    image: {
      src: '/projects/medibook.jpg',
      alt: 'A doctor consulting a patient at a clinic desk',
      credit: 'Ninthgrid',
      creditUrl: 'https://unsplash.com/photos/BsboLMESZg8',
    },
    challenge:
      'Patients at community clinics arrive early and wait for hours with no idea when they will be seen. Missed appointments leave gaps that reception teams cannot fill.',
    approach: [
      'Observed reception desks and patient waiting areas at community clinics',
      'Designed a three-step booking flow that works on the web and over SMS',
      'Added queue position updates and one-tap rescheduling to reduce no-shows',
    ],
    highlights: ['Three-step booking', 'SMS reminders and rescheduling', 'Reception queue board'],
  },
  {
    slug: 'shopsoko',
    name: 'ShopSoko',
    sector: 'Small business',
    summary: 'Mobile platform for small traders.',
    description:
      'Helps market traders and kiosk owners record sales, track stock and take mobile-money orders from regular customers.',
    tags: ['Mobile-first', 'Low literacy', 'Offline'],
    icon: ShoppingBasket,
    year: '2024',
    gradient: 'from-amber-500 to-orange-700',
    image: {
      src: '/projects/shopsoko.jpg',
      alt: 'Traders and fresh produce stalls in a covered market',
      credit: 'Photos By Beks',
      creditUrl: 'https://unsplash.com/photos/PLMiACbs7Y4',
    },
    challenge:
      'Small traders keep records in exercise books, if at all. They cannot see which items make money, and they lose regular customers to traders who accept orders by phone.',
    approach: [
      'Spent market days with traders to understand how they count stock and credit',
      'Designed picture-based stock entry and a one-tap sale for common items',
      'Built offline-first so records are safe even without data',
    ],
    highlights: ['One-tap sales recording', 'Picture-based stock list', 'Weekly profit summary by SMS'],
  },
];

export const approach = [
  {
    icon: Search,
    title: 'Discover',
    text: 'We start in the field. We talk to the people affected, map how things work today, and find the barriers that matter.',
  },
  {
    icon: Layers,
    title: 'Define',
    text: 'We turn findings into a sharp problem statement and prioritised requirements, including accessibility, privacy and local constraints.',
  },
  {
    icon: PenTool,
    title: 'Design',
    text: 'We explore genuinely different alternatives, test them against clear principles, and commit to the one that serves the most people.',
  },
  {
    icon: FlaskConical,
    title: 'Validate',
    text: 'We prototype early and test with real users on real devices, then refine until the design meets measurable targets.',
  },
];

export { team, type TeamMember } from './team';

export const docs = {
  presentation: '/docs/FixMyHood_Presentation.pdf',
  analysis: '/docs/FixMyHood_Project_Analysis.docx',
};

export const deliverables = [
  { part: 'Part 1', title: 'Company website, team and profiles', href: '/team', status: 'Complete' },
  { part: 'Part 2', title: 'Problem domain and contextual research', href: '/work/fixmyhood#problem', status: 'Analysis complete; interviews to be run' },
  { part: 'Part 3', title: 'Design alternatives and evaluation', href: '/work/fixmyhood#alternatives', status: 'Complete' },
  { part: 'Part 4', title: 'Prototype and evaluation plan', href: '/work/fixmyhood/prototype', status: 'Complete' },
  { part: 'Part 5', title: 'Evaluation', href: '/work/fixmyhood#evaluation', status: 'Planned; results after testing' },
  { part: 'Part 6', title: 'Final presentation (PDF)', href: '/docs/FixMyHood_Presentation.pdf', status: 'Complete; PowerPoint to follow' },
  { part: 'Report', title: 'Full project analysis (Word)', href: '/docs/FixMyHood_Project_Analysis.docx', status: 'Complete' },
];

export const focusAreas = [
  {
    icon: Lightbulb,
    title: 'Education',
    text: 'Tools that remove administrative friction for students and institutions, from registration to payments and clearance.',
  },
  {
    icon: MapPinned,
    title: 'Communities',
    text: 'Services that help residents raise issues, coordinate and hold local service providers to account.',
  },
  {
    icon: Stethoscope,
    title: 'Local services',
    text: 'Health, trade and public services designed for the devices, networks and languages people actually use.',
  },
];
