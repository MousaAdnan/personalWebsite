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
        <div className="columns-1 gap-x-10 px-5 pt-6 pb-1 sm:columns-2 sm:px-7 xl:columns-3">
          {stack.map((group) => (
            <section key={group.dir} aria-label={group.dir} className="mb-7 break-inside-avoid">
              <h3 className="font-mono text-sm text-sky">{group.dir}/</h3>
              <ul className="tree mt-1 font-mono text-sm">
                {group.items.map((item) => (
                  <li key={item.name} className="pt-2.5">
                    <span className="text-fg">
                      {/* Wrap between tools, never inside a name like scikit-learn. */}
                      {item.name.split(', ').map((tool, index, all) => (
                        <span key={tool} className="whitespace-nowrap">
                          {tool}
                          {index < all.length - 1 && ', '}
                        </span>
                      ))}
                    </span>
                    <span className="block text-xs leading-relaxed text-faint">{item.where}</span>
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
