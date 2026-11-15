import { profile } from '../data/profile.ts'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line pb-[calc(var(--bar-h)+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-8 gap-y-2 px-5 py-8 font-mono text-xs text-faint sm:px-8">
        <p>
          © {year} {profile.name}. Built with React, TypeScript and Tailwind CSS.
        </p>
        <p className="hidden lg:block">` opens the terminal, 0 to 6 switch sections, gg goes to the top.</p>
      </div>
    </footer>
  )
}
