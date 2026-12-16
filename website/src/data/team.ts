export interface TeamMember {
  slug: string;
  name: string;
  role: string;
  initials: string;
  photo: string;
  bio: string;
  longBio: string[];
  focus: string[];
  fixmyhood: string;
  email?: string;
  linkedin?: string;
}

/** Order follows how the team leads an engagement. Photos live in /public/team. */
export const team: TeamMember[] = [
  {
    slug: 'serena-chepchirchir',
    name: 'Serena Chepchirchir',
    role: 'Project Manager',
    initials: 'SC',
    photo: '/team/serena-chepchirchir.jpg',
    bio: 'Plans and runs every engagement, keeps the team and clients aligned, and makes sure each milestone is delivered on time.',
    longBio: [
      'Serena leads delivery at SafeLink. She turns a client brief into a clear plan with milestones, owners and review points, and keeps every stakeholder informed as the work moves forward.',
      'She makes sure research, design and evaluation each get the time they need, and that decisions are written down so nothing is lost between phases.',
    ],
    focus: ['Project planning', 'Stakeholder coordination', 'Milestone tracking', 'Documentation'],
    fixmyhood: 'Planned the FixMyHood milestones, coordinated the deliverables and presentations, and kept requirements, designs and the prototype consistent.',
    email: 'serenadaniels11@gmail.com',
    linkedin: 'https://www.linkedin.com/in/serena-chepchirchir-9b0a81290',
  },
  {
    slug: 'danson-ngenya',
    name: 'Danson Ngenya',
    role: 'Design Lead',
    initials: 'DN',
    photo: '/team/danson-ngenya.jpg',
    bio: 'Sets the design direction, leads design reviews and makes sure every decision is backed by clear principles and evidence.',
    longBio: [
      'Danson leads design at SafeLink. He frames each problem, guides the team through genuinely different alternatives, and runs the critiques that decide which direction moves forward.',
      'He holds every project to the same standard: user-centred, mobile-first, inclusive and practical for local conditions.',
    ],
    focus: ['Design strategy', 'Design critique', 'Interaction design', 'Usability principles'],
    fixmyhood: 'Led the comparison of the Map-First, Feed-First and Hybrid alternatives and the guiding-question evaluation that selected the hybrid dashboard.',
    email: 'dansonkinyanjui10@gmail.com',
    linkedin: 'https://www.linkedin.com/in/danson-ngenya',
  },
  {
    slug: 'lyn-munene',
    name: 'Lyn Munene',
    role: 'UI/UX Designer',
    initials: 'LM',
    photo: '/team/lyn-munene.jpg',
    bio: 'Designs the flows and interfaces people actually touch, with accessibility and low-cost devices in mind from the first sketch.',
    longBio: [
      'Lyn shapes the end-to-end experience, from task analysis and wireframes to the interactive prototype and visual design.',
      'She designs for real conditions: small screens, patchy data, two languages and users who may be stressed or in a hurry.',
    ],
    focus: ['User research', 'Wireframing and prototyping', 'Visual design', 'Accessibility'],
    fixmyhood: 'Designed the report flow, the privacy preview, the status labels and the interactive prototype, including the moderator console.',
    email: 'gakiimunene20@gmail.com',
    linkedin: 'https://www.linkedin.com/in/lyn-munene05',
  },
  {
    slug: 'nicholus-mugo',
    name: 'Nicholus Mugo',
    role: 'Financial Analyst',
    initials: 'NM',
    photo: '/team/nicholus-mugo.jpg',
    bio: 'Assesses the costs, resources and sustainability of each product so that what we design can be built and run.',
    longBio: [
      'Nicholus brings the business view to every engagement. He estimates build and running costs, compares technology options on value, and helps clients plan for a sustainable service.',
      'He makes sure decisions such as hosting, mapping and notifications are made with their long-term cost in view.',
    ],
    focus: ['Cost analysis', 'Budgeting', 'Sustainability planning', 'Technology value review'],
    fixmyhood: 'Reviewed the cost and sustainability of the selected stack, including hosting, map tiles and why in-app notifications come before SMS.',
    email: 'nickimugo@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nicholas-mugo-29b641325',
  },
];
