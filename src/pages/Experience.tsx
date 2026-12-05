import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { roles } from '../content/experience'
import { roleAnchor } from '../content/anchors'
import { Card, SectionHeading } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'
import { reveal, useReveal } from '../lib/useReveal'

export default function Experience() {
  usePageMeta(
    'Experience — Anthony Breeganzo Thomas',
    'AI engineering experience across production RAG, multi-agent systems, anomaly forecasting, data quality and Python services.',
  )

  const root = useReveal<HTMLDivElement>()

  return (
    <div ref={root}>
      <section id="experience" className="mx-auto max-w-5xl px-5 pt-14 pb-10">
        <div {...reveal(0)}>
          <SectionHeading eyebrow="Experience" title="Systems delivered in the real world">
            <p>
              Production AI work across retrieval, agents, statistical monitoring, cloud services and
              the interfaces operators use to act on the result.
            </p>
          </SectionHeading>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14">
        <div className="space-y-8 border-l border-line pl-6 sm:pl-8">
          {roles.map((role, i) => (
            <Card
              key={`${role.company}-${role.start}`}
              id={roleAnchor(role.company, role.start)}
              {...reveal(i)}
              className="p-6"
            >
              <span
                aria-hidden
                className="absolute top-8 -left-[calc(1.5rem+5px)] size-2.5 rounded-full bg-accent sm:-left-[calc(2rem+5px)]"
              />
              <div className="mb-3 flex flex-wrap items-baseline gap-x-3">
                <h2 className="text-[17px] font-semibold">{role.title}</h2>
                <span className="text-[15px] text-accent">{role.company}</span>
                <span className="ml-auto font-mono text-xs whitespace-nowrap text-faint">
                  {role.start} — {role.end}
                </span>
              </div>
              <p className="mb-4 text-xs text-faint">{role.location}</p>
              <ul className="space-y-2.5">
                {role.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 40)} className="flex gap-2.5 text-[14px] leading-relaxed text-muted">
                    <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-line-strong" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
        <Link to="/skills" className="mt-8 inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
          Technical capabilities <ArrowRight size={14} aria-hidden />
        </Link>
      </section>
    </div>
  )
}
