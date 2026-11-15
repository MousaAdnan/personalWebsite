import type { ReactNode } from 'react'
import { Section } from '../components/Section.tsx'
import { WindowFrame } from '../components/WindowFrame.tsx'
import { education } from '../data/education.ts'

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-x-8 gap-y-1 px-5 py-4 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:px-7">
      <dt className="font-mono text-xs text-faint sm:pt-1">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <WindowFrame title="cat education.txt">
        <dl className="divide-y divide-line">
          <Row label="school">
            <span className="text-lg font-medium">{education.school}</span>
            <span className="text-dim">, {education.place}</span>
          </Row>
          <Row label="degree">{education.degree}</Row>
          <Row label="years">{education.years}</Row>
          <Row label="gpa">
            <span className="tabular-nums">{education.gpa}</span>
          </Row>
          <Row label="honours">{education.honours.join(', ')}</Row>
          <Row label="coursework">
            <span className="text-dim">{education.coursework.join(', ')}</span>
          </Row>
          <Row label="certifications">
            <span className="text-dim">{education.certifications.join(', ')}</span>
          </Row>
        </dl>
      </WindowFrame>
    </Section>
  )
}
