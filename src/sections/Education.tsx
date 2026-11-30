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
            <div className="mt-1 space-y-6 sm:mt-0">
              {education.coursework.map((group) => (
                <div key={group.year}>
                  <h3 className="font-mono text-xs text-sky">{group.year.toLowerCase().replace(' ', '-')}/</h3>
                  <ul className="mt-2.5 space-y-2 sm:space-y-1.5">
                    {group.courses.map((course) => (
                      <li key={course.code} className="grid gap-x-4 text-[0.9375rem] leading-snug sm:grid-cols-[8rem_minmax(0,1fr)]">
                        <span className="font-mono text-sm whitespace-nowrap text-faint">{course.code}</span>
                        <span className="text-dim">{course.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Row>
          <Row label="certifications">
            <span className="text-dim">{education.certifications.join(', ')}</span>
          </Row>
        </dl>
      </WindowFrame>
    </Section>
  )
}
