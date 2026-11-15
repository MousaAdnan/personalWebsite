export interface Project {
  /** Short name used in the terminal: `open recleague`. */
  slug: string
  name: string
  kind: string
  status: 'In use' | 'Live demo' | 'In progress' | 'Course project'
  summary: string
  problem: string
  /** What I personally built, for team projects. */
  myPart?: string
  features: string[]
  stack: string[]
  facts?: { value: string; label: string }[]
  repo?: string
  demo?: { href: string; note?: string }
  /** Shown instead of a link when the code is not public. */
  repoNote?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'recleague',
    name: 'Sports League Match Manager',
    kind: 'Full-stack platform',
    status: 'In use',
    featured: true,
    summary:
      'Signups, waitlists and balanced teams for a 70+ member cricket league, replacing the group chat it used to run on.',
    problem:
      'A league I used to play in ran entirely through WhatsApp. Signups, dropouts and team picks were tracked by hand, and every match took an organizer about fifteen minutes to set up.',
    features: [
      'A 35-endpoint Spring Boot and PostgreSQL REST API behind a React and TypeScript frontend.',
      'Automatic waitlists that promote the next player when someone drops, with row locks so a match can never be overbooked.',
      'A branch-and-bound optimizer that balances teams on batting and bowling and is never worse than a snake draft.',
      'Guest, member and admin roles enforced with Spring Security, Supabase JWT auth and rate limiting.',
      'Scorecard OCR through Cloud Vision, so results come from a photo instead of retyping.',
      '140+ JUnit, MockMvc and Testcontainers tests running in GitHub Actions with CodeQL and gitleaks scans.',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'AWS'],
    facts: [
      { value: '70+', label: 'league members' },
      { value: '35', label: 'API endpoints' },
      { value: '140+', label: 'automated tests' },
    ],
    repo: 'https://github.com/MousaAdnan/recleagueapp',
  },
  {
    slug: 'github-health',
    name: 'GitHub Repository Health Dashboard',
    kind: 'Data pipeline and dashboard',
    status: 'Live demo',
    featured: true,
    summary:
      'Type in a GitHub username and get a 0 to 100 health score for every public repo, so you can tell what is still alive.',
    problem:
      'I wanted to contribute to open source and kept landing on projects that had quietly been abandoned. Checking by hand meant clicking through commits, pull requests and issues one repo at a time.',
    features: [
      'Scores each repo on commit activity (40), pull request merge rate (25), issue close rate (20) and recency (15).',
      'A Python ingest pipeline for the GitHub REST API with rate-limit-aware retry and backoff, using only the standard library.',
      'Parallel fetches that cut a 30-repo analysis from about two minutes to twenty seconds.',
      'An Express and TypeScript API over SQLite, with a React client that charts weekly commits per repo.',
      'Deployed on Render with Docker and nginx. Token auth lifts the API quota from 60 to 5,000 requests an hour.',
    ],
    stack: ['Python', 'TypeScript', 'React', 'Node.js', 'Express', 'SQLite', 'Docker'],
    facts: [
      { value: '0–100', label: 'health score' },
      { value: '6×', label: 'faster analysis' },
      { value: '5,000', label: 'requests per hour' },
    ],
    repo: 'https://github.com/MousaAdnan/github-health-dashboard',
    demo: {
      href: 'https://github-health-o1me.onrender.com/',
      note: 'Free hosting, so the first load can take about 50 seconds.',
    },
  },
  {
    slug: 'vaultwatch',
    name: 'VaultWatch',
    kind: 'Fraud detection, team of five',
    status: 'In progress',
    summary:
      'A real-time financial fraud detector built with Western Cyber Society for the Canadian Tech Summit.',
    problem:
      'Fraud is rare, which is what makes it hard to learn: in our data only 0.13% of transactions are fraudulent, so a model can look accurate while catching nothing.',
    myPart:
      'I own the fraud classifier: training, class weighting, evaluation and tests. I also review the lead developer’s pull requests.',
    features: [
      'Logistic regression and XGBoost models trained on 6.3 million simulated transactions.',
      'Class weighting tuned for a 0.13% fraud rate, so the rare class is not drowned out.',
      'pytest coverage for the model code, inside a GitHub and Jira pull-request workflow.',
    ],
    stack: ['Python', 'Pandas', 'scikit-learn', 'XGBoost', 'pytest'],
    repoNote: 'Team repository, not public yet',
  },
  {
    slug: 'lapsus',
    name: 'Detector Lapsus',
    kind: 'Fall detection and alerting, team of two',
    status: 'In progress',
    summary:
      'Fall detection and caregiver alerting for older adults living alone, with a C++ core and a React dashboard.',
    problem:
      'When someone living alone falls, the dangerous part is the time before anyone finds out. False alarms matter too: alert a family every time someone sits down hard and they stop listening.',
    myPart:
      'I built the care-team model and its builder, the incident state machine and alert dispatch, the REST routes for both, and the React dashboard.',
    features: [
      'Detects a fall as a hard impact, then a large change in orientation, then no recovery.',
      'Gives the resident a 30 to 60 second grace period to cancel before anyone is alerted.',
      'Alerts every caregiver in the first tier by dashboard, simulated SMS and simulated email.',
      'Incidents move through five explicit states, and the full history survives a restart in SQLite.',
      'A C++17 domain core with no UI or network code, a Crow REST server on top, and GoogleTest suites.',
    ],
    stack: ['C++17', 'CMake', 'SQLite', 'React', 'Vite', 'GoogleTest'],
    repoNote: 'Private course repository (CS 3307)',
  },
  {
    slug: 'martype',
    name: 'MarType',
    kind: 'Typing game, team of five',
    status: 'Course project',
    summary: 'A Java and JavaFX typing game built for CS 2212, with saved high scores and a parental dashboard.',
    problem:
      'Five people building separate screens had to end up with one game: shared navigation, scores that survive a restart and a bad save file, and settings a parent can lock.',
    myPart: 'I built score persistence, the screen manager integration and the parental dashboard.',
    features: [
      'A singleton high-score service on Java NIO that keeps the top ten scores across sessions.',
      'A score loader that skips corrupted rows instead of crashing on a damaged save file.',
      'Five JavaFX screens wired into a stack-based screen manager with back navigation.',
      'A PIN-gated dashboard where parents switch two game features on or off.',
    ],
    stack: ['Java', 'JavaFX', 'Java NIO', 'Gradle', 'Git'],
    repoNote: 'Course repository, not public',
  },
]

export const findProject = (slug: string) => projects.find((p) => p.slug === slug)
