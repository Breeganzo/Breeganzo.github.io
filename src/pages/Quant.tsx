import { profile } from '../content/profile'
import { projects } from '../content/projects'
import { skillGroups } from '../content/skills'
import ProjectCard from '../components/ProjectCard'
import { Card, SectionHeading, Tag } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'
import { reveal, useReveal } from '../lib/useReveal'

export default function PersonalWork() {
  usePageMeta(
    'Personal Work — Anthony Breeganzo Thomas',
    'Independent quantitative research, retrieval evaluation and product experiments built to be inspected and re-run.',
  )

  const root = useReveal<HTMLDivElement>()
  const personalProjectSlugs = new Set([
    'alphaflow',
    'entsoe-power-forecasting',
    'credit-risk-scoring',
    'ccdv-f-preparation',
  ])
  const personalProjects = projects.filter((project) => personalProjectSlugs.has(project.slug))
  const quantSkills = skillGroups.filter((g) => g.quant)

  return (
    <div ref={root}>
      <section className="mx-auto max-w-5xl px-5 pt-14 pb-12">
        <div {...reveal(0)}>
          <SectionHeading eyebrow="Personal work" title="Independent work, held to the same standard">
            {profile.personalWorkIntro.map((p) => (
              <p key={p.slice(0, 24)} className="mb-3">
                {p}
              </p>
            ))}
          </SectionHeading>
        </div>

      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div {...reveal(0)}>
          <SectionHeading title="Projects" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {personalProjects.map((p, i) => (
            <div key={p.slug} {...reveal(i)} className="h-full">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-12">
        <div {...reveal(0)}>
          <SectionHeading title="Methods" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {quantSkills.map((g, i) => (
            <Card key={g.name} {...reveal(i)} className="p-5">
              <h3 className="mb-3 text-[13px] font-semibold">{g.name}</h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
