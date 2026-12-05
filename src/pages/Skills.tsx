import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { skillGroups } from '../content/skills'
import { skillAnchor } from '../content/anchors'
import { Card, SectionHeading, Tag } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'
import { reveal, useReveal } from '../lib/useReveal'

export default function Skills() {
  usePageMeta(
    'Skills — Anthony Breeganzo Thomas',
    'AI engineering capabilities across RAG, agents, evaluation, Python, data, cloud and statistical methods.',
  )

  const root = useReveal<HTMLDivElement>()

  return (
    <div ref={root}>
      <section id="skills" className="mx-auto max-w-5xl px-5 pt-14 pb-10">
        <div {...reveal(0)}>
          <SectionHeading eyebrow="Capabilities" title="The stack behind the work">
            <p>
              Grouped by engineering domain without proficiency bars. The project and experience pages
              provide the evidence for each capability.
            </p>
          </SectionHeading>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14">
        <div className="grid gap-4 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Card key={group.name} id={skillAnchor(group.name)} {...reveal(i)} className="p-6">
              <h2 className="mb-4 text-[15px] font-semibold">{group.name}</h2>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
        <Link to="/background" className="mt-8 inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
          Education and credentials <ArrowRight size={14} aria-hidden />
        </Link>
      </section>
    </div>
  )
}
