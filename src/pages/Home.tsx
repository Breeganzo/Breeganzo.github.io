import { Link } from 'react-router-dom'
import { Award, ArrowRight, Download, GraduationCap } from 'lucide-react'
import { profile } from '../content/profile'
import { featuredProjects } from '../content/projects'
import { degrees } from '../content/credentials'
import ProjectCard from '../components/ProjectCard'
import { Badge, SectionHeading, buttonProps } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'
import { reveal, useReveal } from '../lib/useReveal'

export default function Home() {
  usePageMeta(
    'Anthony Breeganzo Thomas — AI Engineer',
    'AI Engineer at Kyndryl. Production generative-AI systems: RAG pipeline design, multi-agent orchestration, and retrieval evaluation.',
  )

  const root = useReveal<HTMLDivElement>()
  const msc = degrees.find((d) => d.id === 'qmul-msc-ai')

  return (
    <div ref={root}>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-5 pt-10 pb-8 sm:pt-16 lg:pb-14">
        <div className="grid items-center gap-10 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p
              {...reveal(0)}
              className="mb-4 font-mono text-xs uppercase text-accent"
            >
              {profile.title} · {profile.company} · {profile.location}
            </p>
            <h1
              {...reveal(1)}
              className="text-[2rem] leading-[1.1] font-semibold text-balance sm:text-[2.55rem]"
            >
              Production AI systems, from retrieval to{' '}
              <span className="text-accent">reliable operation</span>.
            </h1>
            <div {...reveal(2)} className="prose-body mt-6 max-w-2xl space-y-4 text-[15px]">
              {profile.summary.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>

            <div {...reveal(3)} className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/projects" {...buttonProps('primary')}>
                See the work <ArrowRight size={15} aria-hidden />
              </Link>
              <Link to="/personal-work" {...buttonProps('ghost')}>
                Personal work
              </Link>
            </div>

            {profile.resumes.length > 0 && (
              <div
                {...reveal(4)}
                className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px]"
              >
                <span className="text-faint">Download:</span>
                {profile.resumes.map((r) => (
                  <a
                    key={r.file}
                    href={r.file}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-accent hover:underline"
                  >
                    <Download size={13} aria-hidden /> {r.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          <div {...reveal(2)} className="mx-auto hidden w-full max-w-xs lg:block lg:max-w-none">
            <div className="relative">
              <picture>
                <source srcSet={profile.photo.webp} type="image/webp" />
                <img
                  src={profile.photo.jpg}
                  alt={profile.photo.alt}
                  width={900}
                  height={900}
                  // Above the fold: fetched eagerly and with high priority so
                  // the hero does not settle in after first paint.
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="aspect-square w-full rounded-panel border border-line object-cover shadow-float"
                />
              </picture>
              {profile.availability && (
                <span className="glass absolute -bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-pill px-3.5 py-1.5 text-[12px] font-medium whitespace-nowrap">
                  <span
                    aria-hidden
                    className="size-2 rounded-full"
                    style={{ background: '#22c55e', animation: 'pulse-ring 2.4s ease-out infinite' }}
                  />
                  {profile.availability}
                </span>
              )}
            </div>

            <div className="mt-8 space-y-2.5">
              {msc && (
                <Badge
                  icon={<GraduationCap size={17} />}
                  title={`${msc.qualification}${msc.detail ? ` — ${msc.detail}` : ''}`}
                  subtitle={msc.institution}
                />
              )}
              <Badge
                icon={<Award size={17} />}
                title="Commonwealth Scholar"
                subtitle="Fully funded · Innovation & Sustainability"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section id="work" className="mx-auto max-w-5xl px-5 py-14">
        <div {...reveal(0)}>
          <SectionHeading eyebrow="Selected work" title="Featured projects">
            <p>
              Six projects that carry the argument. Each one links to a longer writeup; where there is no
              repository link, the reason is stated rather than left blank.
            </p>
          </SectionHeading>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <div key={p.slug} {...reveal(i)} className="h-full">
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
        >
          All projects <ArrowRight size={14} aria-hidden />
        </Link>
      </section>
    </div>
  )
}
