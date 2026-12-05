import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '../content/profile'
import { SectionHeading, buttonProps } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'
import { reveal, useReveal } from '../lib/useReveal'

export default function Contact() {
  usePageMeta(
    'Contact — Anthony Breeganzo Thomas',
    'Contact Anthony Breeganzo Thomas about AI engineering roles, production RAG, agents and evaluation.',
  )

  const root = useReveal<HTMLDivElement>()

  return (
    <div ref={root}>
      <section id="contact" className="mx-auto max-w-5xl px-5 pt-14 pb-10">
        <div {...reveal(0)}>
          <SectionHeading eyebrow="Contact" title="Let’s talk about the work">
            <p>
              Email is the most reliable route for roles and technical conversations. LinkedIn and
              GitHub provide the professional history and public implementation evidence.
            </p>
          </SectionHeading>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-20">
        <div {...reveal(1)} className="glass-panel px-7 py-12">
          <p className="font-mono text-xs uppercase text-faint">Based in</p>
          <p className="mt-1 text-lg font-semibold">{profile.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} {...buttonProps('primary')}>
              <Mail size={15} aria-hidden /> {profile.email}
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" {...buttonProps('ghost')}>
              <Linkedin size={15} aria-hidden /> LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noreferrer" {...buttonProps('ghost')}>
              <Github size={15} aria-hidden /> GitHub
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
