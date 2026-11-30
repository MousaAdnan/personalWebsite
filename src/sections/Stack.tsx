import { Section } from '../components/Section.tsx'
import { WindowFrame } from '../components/WindowFrame.tsx'
import { stack } from '../data/stack.ts'

export function Stack() {
  return (
    <Section id="stack" title="What I work with" note={`${stack.length} folders`}>
      <p className="mb-8 max-w-[36rem] text-lg text-dim">
        No skill bars. Each line says where I’ve actually used the thing, and that is the whole claim.
      </p>

      <WindowFrame title="tree stack/">
        <div className="divide-y divide-line">
          {stack.map((group) => (
            <section
              key={group.dir}
              aria-label={group.dir}
              className="grid gap-x-8 gap-y-5 px-6 py-7 sm:px-8 sm:py-8 md:grid-cols-[11rem_minmax(0,1fr)]"
            >
              <h3 className="font-mono text-sm text-sky md:pt-0.5">{group.dir}/</h3>
              <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="font-mono text-[0.9375rem] leading-snug text-fg">
                      {/* Wrap between tools, never inside a name like scikit-learn. */}
                      {item.name.split(', ').map((tool, index, all) => (
                        <span key={tool} className="whitespace-nowrap">
                          {tool}
                          {index < all.length - 1 && ', '}
                        </span>
                      ))}
                    </p>
                    <p className="mt-1 text-sm leading-snug text-faint">{item.where}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </WindowFrame>
    </Section>
  )
}
