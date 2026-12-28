import { process } from '../data/site.js'
import { VISUALS } from './BentoVisuals.jsx'
import SectionHeader from './SectionHeader.jsx'

// Bento layout: steps 1 and 2 stack on the left, testing takes the middle, handover the right.
const layout = {
  mapping: 'lg:col-start-1 lg:row-start-1',
  tools: 'lg:col-start-1 lg:row-start-2',
  tests: 'md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1',
  handover: 'md:col-span-2 lg:col-span-1 lg:col-start-3 lg:row-span-2 lg:row-start-1',
}

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeader
        eyebrow="How I work"
        title="Most of the work is planning for failure"
        intro="Getting a workflow to run once is easy. My process spends most of its time on what happens when inputs are messy or an API fails."
      />
      <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1fr_1.45fr_0.9fr]">
        {process.map((p) => {
          const Visual = VISUALS[p.visual]
          const main = p.visual === 'tests'
          return (
            <li
              key={p.step}
              data-reveal
              className={`glass flex flex-col gap-6 rounded-3xl p-6 sm:p-7 ${main ? 'border-signal/35' : ''} ${layout[p.visual]}`}
            >
              <div>
                <span className="font-mono text-sm text-signal">{p.step}</span>
                <h3 className={`mt-3 font-semibold tracking-tight ${main ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>{p.title}</h3>
                <p className={`mt-3 leading-relaxed text-muted ${main ? 'text-lg' : ''}`}>{p.body}</p>
              </div>
              <div className={`flex flex-col ${main || p.visual === 'handover' ? 'flex-1' : 'mt-auto'}`}>
                <Visual />
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
