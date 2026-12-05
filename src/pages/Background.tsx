import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { awards, certifications, degrees } from '../content/credentials'
import { CERTIFICATIONS_ANCHOR, degreeAnchor } from '../content/anchors'
import { Card, SectionHeading } from '../components/ui'
import { usePageMeta } from '../lib/usePageMeta'
import { reveal, useReveal } from '../lib/useReveal'

export default function Background() {
  usePageMeta(
    'Background — Anthony Breeganzo Thomas',
    'Education, certifications and recognition for Anthony Breeganzo Thomas, AI Engineer and Commonwealth Scholar.',
  )

  const root = useReveal<HTMLDivElement>()

  return (
    <div ref={root}>
      <section id="background" className="mx-auto max-w-5xl px-5 pt-14 pb-10">
        <div {...reveal(0)}>
          <SectionHeading eyebrow="Background" title="Education and recognition">
            <p>Formal AI training, completed credentials and recognition that supports the engineering record.</p>
          </SectionHeading>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14">
        <div className="space-y-4">
          {degrees.map((degree, i) => (
            <Card key={degree.institution} id={degreeAnchor(degree.id)} {...reveal(i)} className="p-6">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <h2 className="text-[16px] font-semibold">{degree.qualification}</h2>
                {degree.detail && <span className="text-[13px] text-accent">{degree.detail}</span>}
                <span className="ml-auto font-mono text-xs whitespace-nowrap text-faint">
                  {degree.start} — {degree.end}
                </span>
              </div>
              <p className="mt-1 text-[14px] text-muted">{degree.institution}</p>
              {degree.note && <p className="mt-1.5 text-[13px] leading-relaxed text-faint">{degree.note}</p>}
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Card {...reveal(0)} className="p-6">
            <h2 className="mb-3 text-[15px] font-semibold">Awards</h2>
            <ul className="space-y-3">
              {awards.map((award) => (
                <li key={award.name}>
                  <p className="text-[14px] font-medium">{award.name}</p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{award.detail}</p>
                </li>
              ))}
            </ul>
          </Card>
          <Card id={CERTIFICATIONS_ANCHOR} {...reveal(1)} className="p-6">
            <h2 className="mb-3 text-[15px] font-semibold">Certifications</h2>
            <ul className="space-y-2.5">
              {certifications.map((credential) => (
                <li key={credential.name} className="text-[14px] text-muted">
                  <span className="font-medium text-ink">{credential.name}</span>
                  <span className="block text-[12px] text-faint">{credential.issuer}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Link to="/contact" className="mt-8 inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
          Start a conversation <ArrowRight size={14} aria-hidden />
        </Link>
      </section>
    </div>
  )
}
