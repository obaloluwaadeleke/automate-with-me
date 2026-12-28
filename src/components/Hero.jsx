import { Link } from 'react-router-dom'
import { mailto, profile, stats } from '../data/site.js'
import CoreVisual from './core/CoreVisual.jsx'
import HeroFloor from './core/HeroFloor.jsx'
import './core/core.css'

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32">
      <HeroFloor />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-8">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 font-mono text-xs text-muted">
            <span className="size-1.5 rounded-full bg-signal" aria-hidden />
            {profile.role} · {profile.location}
          </p>
          <h1 className="text-[2.6rem] font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-[3.4rem] xl:text-[3.75rem]">
            Automations that{' '}
            <span className="font-serif font-normal italic text-signal">don’t fail silently.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            I build Make, n8n and AI workflows that take repetitive work off your team. Each one is validated,
            handles errors and alerts someone when something goes wrong, so nothing gets quietly lost.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={mailto('Automation audit request')}
              className="rounded-full bg-signal px-6 py-3.5 text-center font-medium text-ink transition hover:brightness-110"
            >
              Get a free workflow audit
            </a>
            <Link
              to="/#work"
              className="glass rounded-full px-6 py-3.5 text-center font-medium"
            >
              See the builds
            </Link>
          </div>
        </div>

        {/* On wide screens the visual runs past the text column, into the page margin. */}
        <div className="lg:-mr-[clamp(0rem,(100vw-72rem)/2,7rem)]">
          <CoreVisual />
        </div>
      </div>

      <dl className="relative mx-auto mt-10 grid max-w-6xl gap-4 px-4 sm:grid-cols-3 sm:px-6">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-2xl px-6 py-5">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block text-4xl font-semibold tracking-tight">{s.value}</span>
              <span className="mt-2 block text-sm text-muted">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
