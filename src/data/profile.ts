/**
 * Everything personal lives here so the copy can change without touching components.
 * Public files (the resume) are resolved against BASE_URL so the site works from any path.
 */
const asset = (file: string) => `${import.meta.env.BASE_URL}${file}`

export const profile = {
  name: 'Mousa Adnan',
  user: 'mousa',
  host: 'western',
  role: 'Computer Science @ Western University',
  focus: ['AI', 'Software Engineering', 'Cybersecurity'],
  classOf: 2028,
  city: 'London, ON',
  timeZone: 'America/Toronto',

  blurb:
    'I build software for problems that are already someone’s headache: a cricket league that ran on group chats, repos nobody maintains, fraud hiding in 6.3 million simulated transactions.',

  about: [
    'I’m studying computer science at Western, and most of what I know I learned by being handed something unfamiliar. An AI governance engagement at Deloitte. A firewall on a client site. A league organizer who wanted signups out of a group chat.',
    'The pattern is the same each time: research it properly, then build the practical version. I’ve done that across technical internships, research-heavy projects and software I built on my own.',
    'The area I keep coming back to is where AI meets security: understanding how these systems work well enough to secure and govern them.',
  ],

  links: {
    github: { label: 'github.com/MousaAdnan', href: 'https://github.com/MousaAdnan' },
    linkedin: { label: 'linkedin.com/in/mousa-adnan', href: 'https://www.linkedin.com/in/mousa-adnan' },
    email: { label: 'madnan24@uwo.ca', href: 'mailto:madnan24@uwo.ca' },
    resume: { label: 'Mousa_Adnan_Resume.pdf', href: asset('Mousa_Adnan_Resume.pdf') },
  },
} as const

/** What is running right now. Shown as a process table in the About section. */
export const running = [
  { pid: 'aether', since: 'Oct 2026', what: 'Software developer at Western, building a live sensor-data platform for Trinity Aether' },
  { pid: 'vaultwatch', since: 'Oct 2026', what: 'Machine learning developer at Western Cyber Society, training the fraud classifier' },
  { pid: 'wds', since: 'Oct 2026', what: 'Director of Technology at Western Developers Society' },
  { pid: 'lapsus', since: 'Fall 2026', what: 'Detector Lapsus, a fall-detection system in C++ for CS 3307' },
] as const

export const interests = {
  keyboard: [
    'AI and machine learning',
    'Cybersecurity',
    'AI governance and security',
    'Software engineering',
    'Data science',
    'Building products people actually use',
  ],
  away: ['Guitar and music', 'Cricket, and most other sports', 'The gym', 'Drawing and painting'],
} as const

export const sections = [
  { id: 'home', title: 'Home' },
  { id: 'about', title: 'About' },
  { id: 'projects', title: 'Projects' },
  { id: 'stack', title: 'Stack' },
  { id: 'experience', title: 'Experience' },
  { id: 'education', title: 'Education' },
  { id: 'contact', title: 'Contact' },
] as const

export type SectionId = (typeof sections)[number]['id']

export const isSectionId = (value: string): value is SectionId => sections.some((s) => s.id === value)
