import { services } from '../data/site.js'
import { VISUALS } from './BentoVisuals.jsx'
import SectionHeader from './SectionHeader.jsx'

// Bento layout, six columns wide on large screens. Keyed by each service's `visual`.
const layout = {
  extract: 'md:col-span-2 lg:col-span-4',
  routing: 'lg:col-span-2 lg:row-span-2',
  approval: 'lg:col-span-2',
  apps: 'lg:col-span-2',
  rescue: 'lg:col-span-4 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8',
}

function ServiceCard({ service, index }) {
  const Visual = VISUALS[service.visual]
  return (
    <article data-reveal className={`glass flex flex-col gap-6 rounded-3xl p-6 sm:p-7 ${layout[service.visual]}`}>
      <div className="flex flex-col">
        <span className="font-mono text-xs text-dim">{String(index + 1).padStart(2, '0')}</span>
        <h3 className="mt-3 text-xl font-semibold tracking-tight">{service.title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{service.body}</p>
        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-signal/80">
          {service.tags.map((t) => (
            <li key={t}>#{t.toLowerCase().replace(/\s+/g, '-')}</li>
          ))}
        </ul>
      </div>
      <div className={`flex flex-col ${service.visual === 'routing' ? 'flex-1' : 'mt-auto lg:w-full'}`}>
        <Visual />
      </div>
    </article>
  )
}

export default function Services() {
  return (
    <section id="services" className="border-y border-line">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
        <SectionHeader
          eyebrow="What I build"
          title="Hand off the repetitive work. Keep the decisions."
          intro="AI handles the reading, sorting and drafting. Your people keep the decisions that matter, with a clear record of what the workflow did."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
          {/* z-10 keeps the shadow of the card above off the lime. */}
          <article
            data-reveal
            className="relative z-10 flex flex-col justify-between rounded-3xl bg-signal p-6 text-ink sm:p-7 md:col-span-2 lg:col-span-2"
          >
            <h3 className="text-2xl font-semibold leading-tight tracking-tight">Not sure what to automate first?</h3>
            <p className="mt-3 leading-relaxed text-ink/75">
              Send me the task your team repeats most often. I'll reply with how I'd automate it and what it would take.
            </p>
            <a href="#contact" className="mt-6 font-medium underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
              Get a free workflow audit →
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
