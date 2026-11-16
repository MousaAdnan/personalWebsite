# personalWebsite

My portfolio: a terminal-inspired single page built with React, TypeScript, Tailwind CSS and Vite.

The terminal in the hero is real. Commands run, Tab completes, the up arrow recalls history, and
`cd projects` or `open recleague` drive the page itself. The bar along the bottom is navigation
styled as a tmux status line.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

Other scripts:

| Command | What it does |
|---|---|
| `npm run build` | Type-check, then build to `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run typecheck` | TypeScript only |
| `npm run lint` | oxlint |

Node 20.19 or newer.

## Changing the content

All copy lives in `src/data/`. Components never hard-code it.

| File | Holds |
|---|---|
| `profile.ts` | Name, links, hero blurb, about paragraphs, interests, the section list |
| `projects.ts` | Project cards and their detail dialogs |
| `experience.ts` | Roles, newest first |
| `stack.ts` | Tools, grouped, each with where it was used |
| `education.ts` | Degree, GPA, honours, coursework, certifications |

To add a project, append an object to `projects` in `projects.ts`. It shows up as a card, in
`ls projects/`, in tab completion, and as `open <slug>` with no other changes.

The resume served by every download link (the buttons and the `resume` command) is
`public/Mousa_Adnan_Resume.pdf`. It is the website copy of the resume, with no phone number. To update it,
replace that file and keep the same name, so the links stay unchanged.

## Terminal commands

| Command | Result |
|---|---|
| `help` | Lists the commands |
| `whoami` | The short version |
| `cat about.txt`, `cat interests.txt`, `cat stack.txt`, `cat education.txt` | Read a file |
| `ls`, `ls projects/` | List files or projects |
| `cat projects/<slug>.md` | Project summary |
| `open <slug>` | Open a project write-up |
| `open github`, `open linkedin` | Open a profile in a new tab |
| `cd <section>` | Scroll to a section (`cd ~` for the top) |
| `git log` | Work history |
| `./connect.sh` | Contact details |
| `resume` | Download the resume |
| `email` | Copy the email address |
| `history`, `clear` | What you would expect |

There are a few unlisted ones too.

Page shortcuts: `` ` `` toggles the terminal drawer, `0` to `6` jump between sections, `gg` returns to the top.

## Structure

```
src/
  data/         content
  context/      page-level UI state (open dialog, drawer, scroll-to-section)
  hooks/        active section, clock, in-view, reduced motion, hotkeys
  terminal/     command registry, session state, terminal view, drawer
  components/   status bar, window frame, section layout, project card and dialog
  sections/     hero, about, projects, stack, experience, education, contact, footer
  index.css     design tokens and the few styles Tailwind utilities do not cover
```

Adding a terminal command is one entry in `src/terminal/commands.tsx`. Give it an `example` to list it in `help`.

## Deploying

`npm run build` produces a static `dist/` folder that works on any static host (Vercel, Netlify,
GitHub Pages, Cloudflare Pages). The build uses relative asset paths, so it also works from a
subfolder such as `username.github.io/personalWebsite/`.

### Vercel

Import `MousaAdnan/personalWebsite` into Vercel with these settings:

| Setting | Value |
|---|---|
| Framework preset | Vite |
| Root directory | `./` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |
| Environment variables | None |

Pushes to `main` deploy to production. Pushes to any other branch get a preview URL. The build
type-checks first, so a TypeScript error fails the deploy. Run `npm run build` locally before pushing.

### Custom domain

Add the apex domain and `www` under Project Settings, then Domains, in Vercel. Then add the records
Vercel lists at the domain registrar (for GoDaddy, under the domain's DNS settings):

| Type | Name | Value |
|---|---|---|
| A | `@` | The IP Vercel shows |
| CNAME | `www` | The target Vercel shows |

Remove the registrar's default parked A record for `@` first. Vercel issues the HTTPS certificate
automatically once DNS resolves.

### Security headers

`vercel.json` sets a Content Security Policy and the usual hardening headers (`nosniff`, no
framing, a strict referrer policy, and a Permissions-Policy that turns off camera, microphone and
location). The policy only allows scripts, styles, fonts and images from the site itself. If you add
an external script, font, analytics tool or embed, add its host to the matching directive in
`vercel.json`, or the browser will block it.

After the site has a domain, change the `og:image` tag in `index.html` to the absolute URL of
`og.png`. Link previews on LinkedIn and elsewhere need an absolute address.

## Accessibility

Semantic landmarks and headings, a native `<dialog>` for project details, visible focus rings,
keyboard access to everything, and `prefers-reduced-motion` respected throughout: the typed intro
and section entrances are skipped when it is set.
