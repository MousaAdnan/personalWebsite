export interface Role {
  title: string
  org: string
  start: string
  /** Omitted while the role is ongoing. */
  end?: string
  place: string
  kind: 'role' | 'internship'
  points: string[]
}

/** Newest first, the way `git log` prints. */
export const experience: Role[] = [
  {
    title: 'Software Developer',
    org: 'Western University',
    start: 'Oct 2026',
    place: 'London, Canada',
    kind: 'role',
    points: [
      'Developing web and Android software for Trinity Aether, a London, Ontario maker of radiation-resistant wireless devices.',
      'Rebuilding the product website and building a platform that shows remote sensor data in real time with live charts.',
      'Building public pages and authorized-access pages for the sensor platform, backed by a remote database.',
    ],
  },
  {
    title: 'Machine Learning Developer',
    org: 'Western Cyber Society',
    start: 'Oct 2026',
    place: 'London, Canada',
    kind: 'role',
    points: [
      'Building the fraud classifier for VaultWatch, a five-person team’s financial fraud detector for the Canadian Tech Summit.',
      'Training logistic regression and XGBoost models on 6.3M simulated transactions, weighting for a 0.13% fraud rate.',
      'Reviewing the lead developer’s pull requests in a GitHub and Jira workflow and writing pytest tests for my models.',
    ],
  },
  {
    title: 'Director of Technology',
    org: 'Western Developers Society',
    start: 'Oct 2026',
    place: 'London, Canada',
    kind: 'role',
    points: [
      'Leading technology for a student developer society of about 80 members, overseeing its web services and technical events.',
      'Architecting the Spark application backend solo, from the Postgres schema to secured, tested Vercel serverless APIs.',
      'Co-leading a technical workshop for Western students end to end, owning its topic, format and date.',
    ],
  },
  {
    title: 'AI Governance and Security Intern',
    org: 'Deloitte',
    start: 'Aug 2026',
    end: 'Sep 2026',
    place: 'Dubai, United Arab Emirates',
    kind: 'internship',
    points: [
      'Advised Gulf government clients on AI governance, building a 15-control platform proof of concept used in three pitches.',
      'Ran ISO/IEC 42001 gap assessments mapping 30+ controls to the NIST AI RMF, cutting roadmap prep time by 13%.',
      'Led two requirements workshops for a national education ministry, turning 24+ obligations into controls.',
      'Designed an AI governance workshop for a national culture ministry, training 35 auditors to audit agentic AI.',
    ],
  },
  {
    title: 'Cybersecurity Technical Intern',
    org: 'Corvit Networks',
    start: 'Jul 2025',
    end: 'Aug 2025',
    place: 'Dubai, United Arab Emirates',
    kind: 'internship',
    points: [
      'Provided on-site network and security support to clients, configuring firewalls and enterprise operating systems.',
      'Authored a Managed SOC proposal mapped to UAE TDRA and Saudi CST rules, with a phased rollout roadmap.',
    ],
  },
]

/** Stable seven-character id derived from the role itself, so nothing here is hand-invented. */
export function shortHash(role: Role): string {
  const input = `${role.org}|${role.title}|${role.start}`
  let h = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7)
}
