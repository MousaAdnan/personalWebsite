import { useEffect } from 'react'
import { revealApp } from './boot.ts'
import { ProjectDialog } from './components/ProjectDialog.tsx'
import { StatusBar } from './components/StatusBar.tsx'
import { UiProvider } from './context/UiProvider.tsx'
import { useHotkeys } from './hooks/useHotkeys.ts'
import { About } from './sections/About.tsx'
import { Contact } from './sections/Contact.tsx'
import { Education } from './sections/Education.tsx'
import { Experience } from './sections/Experience.tsx'
import { Footer } from './sections/Footer.tsx'
import { Hero } from './sections/Hero.tsx'
import { Projects } from './sections/Projects.tsx'
import { Stack } from './sections/Stack.tsx'
import { TerminalDrawer } from './terminal/TerminalDrawer.tsx'
import { TerminalProvider } from './terminal/TerminalProvider.tsx'

function Page() {
  useHotkeys()

  // First render is committed: fade the loading skeleton out and the page in.
  useEffect(revealApp, [])

  return (
    <>
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Stack />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ProjectDialog />
      <TerminalDrawer />
      <StatusBar />
    </>
  )
}

export default function App() {
  return (
    <UiProvider>
      <TerminalProvider>
        <Page />
      </TerminalProvider>
    </UiProvider>
  )
}
