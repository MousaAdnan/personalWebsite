export interface StackGroup {
  dir: string
  items: { name: string; where: string }[]
}

/**
 * No skill bars and no self-assigned percentages.
 * Every entry says where it was actually used, and that is the whole claim.
 */
export const stack: StackGroup[] = [
  {
    dir: 'languages',
    items: [
      { name: 'Java', where: 'league platform, MarType' },
      { name: 'Python', where: 'health dashboard, VaultWatch' },
      { name: 'TypeScript / JavaScript', where: 'league platform, health dashboard, this site' },
      { name: 'C++', where: 'Detector Lapsus' },
      { name: 'C', where: 'systems coursework, CS50x' },
      { name: 'SQL', where: 'PostgreSQL and SQLite schemas' },
      { name: 'HTML / CSS', where: 'every frontend here' },
    ],
  },
  {
    dir: 'backend',
    items: [
      { name: 'Spring Boot, Spring Security', where: 'league platform' },
      { name: 'Node.js, Express', where: 'health dashboard' },
      { name: 'FastAPI', where: 'hackathon project' },
      { name: 'PostgreSQL', where: 'league platform, WDS Spark' },
      { name: 'SQLite', where: 'health dashboard, Detector Lapsus' },
    ],
  },
  {
    dir: 'frontend',
    items: [
      { name: 'React', where: 'league platform, health dashboard, Detector Lapsus' },
      { name: 'Tailwind CSS', where: 'this site' },
      { name: 'Vite', where: 'build tooling' },
    ],
  },
  {
    dir: 'data-and-ml',
    items: [
      { name: 'Machine learning', where: 'VaultWatch, DeepLearning.AI specialization' },
      { name: 'Pandas, scikit-learn, XGBoost', where: 'VaultWatch' },
      { name: 'Power BI, Excel', where: 'incident and compliance dashboards at Corvit' },
    ],
  },
  {
    dir: 'tooling',
    items: [
      { name: 'Git, GitHub Actions', where: 'CI on the league platform' },
      { name: 'Docker', where: 'league platform, health dashboard' },
      { name: 'AWS', where: 'league platform deployment' },
      { name: 'JUnit, pytest', where: 'backend and model tests' },
      { name: 'Jira', where: 'VaultWatch team workflow' },
    ],
  },
  {
    dir: 'security-and-governance',
    items: [
      { name: 'ISO/IEC 42001, NIST AI RMF', where: 'Deloitte' },
      { name: 'Firewalls and network support', where: 'Corvit Networks' },
      { name: 'CompTIA Security+', where: 'certification' },
    ],
  },
  {
    dir: 'foundations',
    items: [
      { name: 'Data structures and algorithms', where: 'coursework, the team balancer' },
      { name: 'Object-oriented design', where: 'coursework, Detector Lapsus' },
      { name: 'Operating systems', where: 'coursework' },
    ],
  },
]
