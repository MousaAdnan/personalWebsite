import type { ReactNode } from 'react'
import { education } from '../data/education.ts'
import { experience, shortHash } from '../data/experience.ts'
import { interests, isSectionId, profile, sections, type SectionId } from '../data/profile.ts'
import { findProject, projects } from '../data/projects.ts'
import { stack } from '../data/stack.ts'
import { CopyEmail, Ext, Lines, Run } from './output.tsx'

/** What a command is allowed to do to the page around it. */
export interface Env {
  goTo: (id: SectionId) => void
  openProject: (slug: string) => void
  closeDrawer: () => void
  clear: () => void
  history: readonly string[]
}

/** Returned by commands that should leave no trace in the scrollback (`clear`). */
export const NO_ECHO = Symbol('no-echo')

interface Command {
  summary: string
  /** A ready-to-run example shown in `help`. Commands without one stay out of the help list. */
  example?: string
  run: (args: string[], env: Env) => ReactNode | typeof NO_ECHO
}

const linkTargets = ['github', 'linkedin', 'resume', 'email'] as const

function downloadResume() {
  const a = document.createElement('a')
  a.href = profile.links.resume.href
  a.download = profile.links.resume.label
  document.body.append(a)
  a.click()
  a.remove()
}

/* ------------------------------------------------------------------ files */

const files: Record<string, () => ReactNode> = {
  'about.txt': () => (
    <Lines>
      <p className="text-fg">
        I like problems I don’t understand yet. I read until I do, then I build the practical version.
      </p>
      <p>
        So far: internships in AI governance and cybersecurity, a platform a real cricket league runs on, and a fraud
        classifier I’m training now.
      </p>
      <p className="text-faint">
        next: <Run cmd="ls projects/" /> or <Run cmd="cat interests.txt" />
      </p>
    </Lines>
  ),

  'interests.txt': () => (
    <div className="grid gap-x-10 gap-y-3 sm:grid-cols-2">
      <div>
        <p className="text-faint italic"># at the keyboard</p>
        <ul>
          {interests.keyboard.map((item) => (
            <li key={item} className="text-fg">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="text-faint italic"># away from it</p>
        <ul>
          {interests.away.map((item) => (
            <li key={item} className="text-fg">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-1 text-faint">
          try <Run cmd="guitar" /> or <Run cmd="cricket" />
        </p>
      </div>
    </div>
  ),

  'stack.txt': () => (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
      {stack.map((group) => (
        <div key={group.dir} className="contents">
          <dt className="text-sky">{group.dir}/</dt>
          <dd>{group.items.map((item) => item.name).join(', ')}</dd>
        </div>
      ))}
    </dl>
  ),

  'experience.log': () => (
    <ul className="space-y-1">
      {experience.map((role) => (
        <li key={shortHash(role)} className="flex gap-3">
          <span className="shrink-0 text-amber">{shortHash(role)}</span>
          <span>
            <span className="text-fg">{role.title}</span>, {role.org}{' '}
            <span className="text-faint">
              ({role.start} to {role.end ?? 'present'})
            </span>
          </span>
        </li>
      ))}
      <li className="text-faint">
        full log: <Run cmd="cd experience" />
      </li>
    </ul>
  ),

  'education.txt': () => (
    <Lines>
      <p className="text-fg">
        {education.degree}, {education.school}
      </p>
      <p>
        {education.years}. GPA {education.gpa}.
      </p>
      <p>{education.honours.join(', ')}.</p>
      <p className="text-faint">certifications: {education.certifications.join(', ')}</p>
    </Lines>
  ),

  'contact.txt': () => <ConnectOutput />,
}

function ConnectOutput() {
  const { email, github, linkedin } = profile.links
  return (
    <Lines>
      <p className="text-fg">
        Interested in collaborating, building something, or just talking about AI and software? Let’s connect.
      </p>
      <dl className="grid grid-cols-[auto_1fr] gap-x-4">
        <dt className="text-faint">email</dt>
        <dd>
          <Ext href={email.href}>{email.label}</Ext>
        </dd>
        <dt className="text-faint">github</dt>
        <dd>
          <Ext href={github.href}>{github.label}</Ext>
        </dd>
        <dt className="text-faint">linkedin</dt>
        <dd>
          <Ext href={linkedin.href}>{linkedin.label}</Ext>
        </dd>
        <dt className="text-faint">resume</dt>
        <dd>
          <Run cmd="resume">download the PDF</Run>
        </dd>
      </dl>
    </Lines>
  )
}

function ProjectFile({ slug }: { slug: string }) {
  const project = findProject(slug)
  if (!project) return null
  return (
    <Lines>
      <p>
        <span className="text-fg">{project.name}</span> <span className="text-faint">[{project.status.toLowerCase()}]</span>
      </p>
      <p>{project.summary}</p>
      <p className="text-faint">{project.stack.join(', ')}</p>
      <p className="text-faint">
        full write-up: <Run cmd={`open ${slug}`} />
      </p>
    </Lines>
  )
}

/** Accepts `recleague`, `recleague.md`, `projects/recleague` and `projects/recleague.md`. */
const projectSlug = (path: string) => path.replace(/^projects\//, '').replace(/\.md$/, '')

/* --------------------------------------------------------------- commands */

const commands: Record<string, Command> = {
  help: {
    summary: 'show this list',
    example: 'help',
    run: () => (
      <div className="space-y-2">
        <p>Everything here runs. Click a command or type it.</p>
        <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-0.5">
          {Object.entries(commands)
            .filter(([, command]) => command.example)
            .map(([name, command]) => (
              <div key={name} className="contents">
                <dt>
                  <Run cmd={command.example!} />
                </dt>
                <dd>{command.summary}</dd>
              </div>
            ))}
        </dl>
        <p className="text-faint">
          Tab completes and the up arrow recalls. Anywhere on the page, ` opens this terminal, 0 to 6 jump between
          sections and gg returns to the top.
        </p>
      </div>
    ),
  },

  whoami: {
    summary: 'the short version',
    example: 'whoami',
    run: () => (
      <Lines>
        <p className="text-fg">{profile.name}</p>
        <p>
          {profile.role}, class of {profile.classOf}
        </p>
        <p className="text-green">{profile.focus.join(' | ')}</p>
      </Lines>
    ),
  },

  cat: {
    summary: 'read a file',
    example: 'cat about.txt',
    run: ([path]) => {
      if (!path) {
        return (
          <p>
            usage: cat &lt;file&gt;. Try <Run cmd="cat about.txt" />
          </p>
        )
      }
      if (files[path]) return files[path]()
      if (path === 'resume.pdf') {
        return (
          <p>
            resume.pdf is a binary. Run <Run cmd="resume" /> to download it.
          </p>
        )
      }
      if (path === 'projects' || path === 'projects/') return <p>cat: {path}: is a directory</p>
      if (findProject(projectSlug(path))) return <ProjectFile slug={projectSlug(path)} />
      return (
        <p>
          cat: {path}: no such file. <Run cmd="ls" /> shows what is here.
        </p>
      )
    },
  },

  ls: {
    summary: 'list files, or the projects folder',
    example: 'ls projects/',
    run: ([path]) => {
      if (!path || path === '.' || path === '~') {
        return (
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {Object.keys(files).map((file) => (
              <li key={file}>
                <Run cmd={`cat ${file}`}>{file}</Run>
              </li>
            ))}
            <li>
              <Run cmd="resume">resume.pdf</Run>
            </li>
            <li>
              <Run cmd="ls projects/" folder>
                projects/
              </Run>
            </li>
          </ul>
        )
      }
      if (path === 'projects' || path === 'projects/') {
        return (
          <ul className="space-y-1">
            {projects.map((project) => (
              <li key={project.slug} className="grid gap-x-4 sm:grid-cols-[11rem_1fr]">
                <Run cmd={`open ${project.slug}`}>{project.slug}.md</Run>
                <span>
                  {project.name} <span className="text-faint">[{project.status.toLowerCase()}]</span>
                </span>
              </li>
            ))}
          </ul>
        )
      }
      return <p>ls: {path}: no such file or directory</p>
    },
  },

  cd: {
    summary: 'jump to a section of the page',
    example: 'cd projects',
    run: ([raw], env) => {
      const target = (raw ?? '~').replace(/^~\//, '').replace(/\/$/, '')
      const id = ['', '~', '/', '..', '-'].includes(target) ? 'home' : target
      if (isSectionId(id)) {
        env.goTo(id)
        return <p className="text-faint">~/{id === 'home' ? '' : id}</p>
      }
      return (
        <p>
          cd: no such section: {raw}. Sections: {sections.map((s) => s.id).join(', ')}
        </p>
      )
    },
  },

  open: {
    summary: 'open a project write-up, or a link',
    example: 'open recleague',
    run: ([raw], env) => {
      if (!raw) {
        return (
          <p>
            usage: open &lt;name&gt;. Projects: {projects.map((p) => p.slug).join(', ')}. Links: {linkTargets.join(', ')}.
          </p>
        )
      }
      const name = projectSlug(raw.toLowerCase())
      if (findProject(name)) {
        env.openProject(name)
        return <p className="text-faint">opening projects/{name}.md</p>
      }
      if (name === 'github' || name === 'linkedin') {
        const link = profile.links[name]
        window.open(link.href, '_blank', 'noopener,noreferrer')
        return (
          <p>
            Opening <Ext href={link.href}>{link.label}</Ext> in a new tab.
          </p>
        )
      }
      if (name === 'resume') return commands.resume.run([], env)
      if (name === 'email') return commands.email.run([], env)
      return (
        <p>
          open: nothing called {raw}. <Run cmd="ls projects/" /> lists the projects.
        </p>
      )
    },
  },

  git: {
    summary: 'where I have worked, newest first',
    example: 'git log',
    run: ([sub]) =>
      sub === 'log' ? (
        files['experience.log']()
      ) : (
        <p>
          Only <Run cmd="git log" /> works in here. The real history is on{' '}
          <Ext href={profile.links.github.href}>GitHub</Ext>.
        </p>
      ),
  },

  './connect.sh': {
    summary: 'how to reach me',
    example: './connect.sh',
    run: () => <ConnectOutput />,
  },

  resume: {
    summary: 'download my resume as a PDF',
    example: 'resume',
    run: () => {
      downloadResume()
      return (
        <p>
          Downloading {profile.links.resume.label}. If nothing happened,{' '}
          <Ext href={profile.links.resume.href}>open it here</Ext>.
        </p>
      )
    },
  },

  email: {
    summary: 'copy my email address',
    example: 'email',
    run: () => <CopyEmail />,
  },

  history: {
    summary: 'what you have run so far',
    example: 'history',
    run: (_args, env) => (
      <ol>
        {env.history.map((line, i) => (
          <li key={i} className="flex gap-4">
            <span className="w-6 shrink-0 text-right text-faint">{i + 1}</span>
            <span>{line}</span>
          </li>
        ))}
      </ol>
    ),
  },

  clear: {
    summary: 'clear the screen',
    example: 'clear',
    run: (_args, env) => {
      env.clear()
      return NO_ECHO
    },
  },

  /* ---- shortcuts that work but stay out of `help` to keep it short ---- */

  projects: { summary: 'list projects', run: (_a, env) => commands.ls.run(['projects/'], env) },
  stack: { summary: 'print the stack', run: () => files['stack.txt']() },
  skills: { summary: 'print the stack', run: () => files['stack.txt']() },
  experience: { summary: 'print the work log', run: () => files['experience.log']() },
  education: { summary: 'print education', run: () => files['education.txt']() },
  contact: { summary: 'how to reach me', run: () => <ConnectOutput /> },
  github: { summary: 'open GitHub', run: (_a, env) => commands.open.run(['github'], env) },
  linkedin: { summary: 'open LinkedIn', run: (_a, env) => commands.open.run(['linkedin'], env) },
  pwd: { summary: 'print working directory', run: () => <p>/home/{profile.user}</p> },
  echo: { summary: 'say it back', run: (args) => <p>{args.join(' ')}</p> },
  date: {
    summary: 'the time where I am',
    run: () => (
      <p>
        {new Intl.DateTimeFormat('en-CA', {
          timeZone: profile.timeZone,
          dateStyle: 'full',
          timeStyle: 'short',
        }).format(new Date())}{' '}
        in London, Ontario
      </p>
    ),
  },
  exit: {
    summary: 'close the terminal drawer',
    run: (_a, env) => {
      env.closeDrawer()
      return <p className="text-faint">logout</p>
    },
  },

  /* ------------------------------------------------------ small surprises */

  sudo: {
    summary: '',
    run: (args) =>
      args.join(' ').includes('hire') ? (
        <p>
          <span className="text-green">Permission granted.</span> Next step: <Run cmd="./connect.sh" />
        </p>
      ) : (
        <p>{profile.user} is not in the sudoers file. This incident will be reported.</p>
      ),
  },
  rm: { summary: '', run: () => <p>rm: refusing. I worked hard on these files.</p> },
  vim: {
    summary: '',
    run: () => (
      <p>
        Not opening an editor you can’t exit. <Run cmd="cat about.txt" /> is safer.
      </p>
    ),
  },
  man: {
    summary: '',
    run: () => (
      <p>
        No manual pages. <Run cmd="help" /> is the manual.
      </p>
    ),
  },
  guitar: {
    summary: '',
    run: () => (
      <div>
        <pre className="leading-snug text-green">
          {[
            'e|-----------------------0-3-|',
            'B|-------------------0-3-----|',
            'G|---------------0-2---------|',
            'D|-----------0-2-------------|',
            'A|-------0-2-----------------|',
            'E|---0-3---------------------|',
          ].join('\n')}
        </pre>
        <p className="mt-1">E minor pentatonic, open position. Where everyone starts and nobody really leaves.</p>
      </div>
    ),
  },
  cricket: {
    summary: '',
    run: () => {
      // One over, bowled fresh each time the command runs.
      const outcomes = ['0', '0', '1', '1', '1', '2', '4', '4', '6', 'W'] as const
      const balls = Array.from({ length: 6 }, () => outcomes[Math.floor(Math.random() * outcomes.length)])
      const runs = balls.reduce((sum, ball) => sum + (ball === 'W' ? 0 : Number(ball)), 0)
      const wickets = balls.filter((ball) => ball === 'W').length
      return (
        <Lines>
          <p>
            this over:{' '}
            {balls.map((ball, i) => (
              <span key={i} className={ball === 'W' ? 'text-rose' : ball === '4' || ball === '6' ? 'text-green' : ''}>
                {ball === '0' ? '.' : ball}{' '}
              </span>
            ))}
          </p>
          <p className="text-fg">
            {runs} for {wickets}. {wickets > 1 ? 'Rough over.' : runs >= 12 ? 'The bowler wants a word.' : 'Tidy.'}{' '}
            <span className="text-faint">Run it again for the next over.</span>
          </p>
        </Lines>
      )
    },
  },
}

commands.vi = commands.vim
commands.nano = commands.vim
commands.emacs = commands.vim

/* ---------------------------------------------------------------- engine */

export function execute(input: string, env: Env): ReactNode | typeof NO_ECHO {
  const [name, ...args] = input.trim().split(/\s+/)
  const command = commands[name.toLowerCase()]
  if (!command) {
    return (
      <p>
        command not found: {name}. <Run cmd="help" /> lists what works.
      </p>
    )
  }
  return command.run(args, env)
}

const argumentsFor: Record<string, () => string[]> = {
  cat: () => [...Object.keys(files), ...projects.map((p) => `projects/${p.slug}.md`)],
  ls: () => ['projects/'],
  cd: () => sections.map((s) => s.id),
  open: () => [...projects.map((p) => p.slug), ...linkTargets],
  git: () => ['log'],
}

/** Tab completion: every full line the current input could grow into. */
export function complete(input: string): string[] {
  const text = input.replace(/^\s+/, '')
  if (!text) return []
  const space = text.indexOf(' ')
  if (space === -1) {
    return Object.entries(commands)
      .filter(([name, command]) => command.summary && name.startsWith(text.toLowerCase()))
      .map(([name]) => name)
  }
  const name = text.slice(0, space)
  const partial = text.slice(space + 1).trimStart()
  const options = argumentsFor[name]?.() ?? []
  return options.filter((option) => option.startsWith(partial)).map((option) => `${name} ${option}`)
}

export const introCommands = ['whoami', 'cat about.txt'] as const
export const suggested = ['help', 'whoami', 'cat about.txt', 'ls projects/', 'cat interests.txt'] as const
