import { ArrowRight, Check, FileText, KeyRound, Link2, BellRing, Mail, UserCheck, Workflow } from 'lucide-react'
import { APP_LOGOS } from './core/logos.jsx'

// Small illustrations for the bento cards. The card text says the same thing in words, so these
// are hidden from screen readers. The values in them are made-up examples.

const box = 'glass-soft rounded-xl'

function Logos({ names, className = '' }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {names.map((name) => {
        const Logo = APP_LOGOS[name]
        return (
          <span key={name} className="glass-soft grid size-11 place-items-center rounded-xl">
            <Logo className="size-5" />
          </span>
        )
      })}
    </div>
  )
}

function Extract() {
  const rows = [['vendor', '"Example Ltd"'], ['amount', '48500'], ['due_date', '"2026-05-30"']]
  return (
    <div aria-hidden className="grid items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
      <div className={`${box} p-4 text-sm leading-relaxed text-muted`}>
        <Mail className="mb-2 size-4 text-fg" strokeWidth={1.8} />
        “Hi, invoice from <mark className="bento-mark">Example Ltd</mark> attached,{' '}
        <mark className="bento-mark">48,500</mark> due <mark className="bento-mark">end of May</mark>.”
      </div>
      <ArrowRight className="mx-auto size-5 rotate-90 text-signal sm:rotate-0" strokeWidth={1.8} />
      <div className={`${box} p-4 font-mono text-xs leading-6`}>
        <p className="text-dim">{'{'}</p>
        {rows.map(([k, v]) => (
          <p key={k} className="pl-3">
            <span className="text-violet">{k}</span>
            <span className="text-dim">: </span>
            <span className="text-signal">{v}</span>
          </p>
        ))}
        <p className="text-dim">{'}'}</p>
      </div>
    </div>
  )
}

function Routing() {
  const routes = [
    ['High value', 'Sales call', 'bg-signal'],
    ['Quick question', 'Support inbox', 'bg-sky'],
    ['Not ready yet', 'Follow-up emails', 'bg-violet'],
  ]
  return (
    <div aria-hidden className="flex flex-1 flex-col text-sm">
      <div className={`${box} p-4`}>
        <p className="flex items-center gap-2.5 font-medium">
          <Mail className="size-4 text-signal" strokeWidth={1.8} /> New enquiry
        </p>
        <dl className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-xs">
          <div className="flex justify-between"><dt className="text-muted">Service</dt><dd>Website</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Value</dt><dd className="text-signal">High</dd></div>
        </dl>
      </div>
      <div className="ml-6 flex flex-1 flex-col justify-around border-l border-white/15 pt-3">
        {routes.map(([tag, to, dot]) => (
          <div key={tag} className="relative py-1.5 pl-6">
            <span className="absolute top-1/2 left-0 h-px w-6 bg-white/15" />
            <div className={`${box} px-4 py-2.5`}>
              <p className="flex items-center gap-2 text-xs text-muted">
                <span className={`size-1.5 rounded-full ${dot}`} /> {tag}
              </p>
              <p className="mt-0.5 font-medium">{to}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Approval() {
  return (
    <div aria-hidden className="space-y-2 text-sm">
      <div className={`${box} flex items-center justify-between gap-3 px-4 py-2.5`}>
        <span className="text-muted">Under the limit</span>
        <span className="flex items-center gap-1.5 text-signal"><Check className="size-4" strokeWidth={2} /> Approved</span>
      </div>
      <div className={`${box} flex items-center justify-between gap-3 px-4 py-2.5`}>
        <span className="text-muted">Over the limit</span>
        <span className="flex items-center gap-1.5 text-amber"><UserCheck className="size-4" strokeWidth={2} /> Manager</span>
      </div>
    </div>
  )
}

function Apps() {
  return (
    <div aria-hidden className="flex-1">
      <Logos names={['Airtable', 'Google Sheets', 'Google Drive', 'OpenAI', 'Claude', 'Zapier']} className="lg:grid lg:grid-cols-6 lg:*:aspect-square lg:*:size-auto" />
    </div>
  )
}

function Rescue() {
  const log = [
    ['create_record', 'failed: field missing', 'text-amber'],
    ['mapping', 'fixed', 'text-sky'],
    ['validate', 'check added', 'text-violet'],
    ['create_record', 'saved', 'text-signal'],
  ]
  return (
    <div aria-hidden className={`${box} p-4 font-mono text-xs leading-6`}>
      {log.map(([step, result, tone], i) => (
        <p key={i} className="flex justify-between gap-4">
          <span className="text-muted">{step}</span>
          <span className={tone}>{result}</span>
        </p>
      ))}
    </div>
  )
}

function Tests() {
  const cases = [
    ['Bad input', 'Rejected with a reason'],
    ['Missing field', 'Sent to a person'],
    ['API error', 'Retried, then alerted'],
    ['Duplicate', 'Skipped'],
  ]
  return (
    <ul aria-hidden className="grid flex-1 gap-2 text-sm sm:grid-cols-2 lg:grid-cols-1">
      {cases.map(([test, result]) => (
        <li key={test} className={`${box} flex items-start gap-3 p-4 lg:items-center lg:py-3`}>
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-signal/15 text-signal">
            <Check className="size-3" strokeWidth={2.5} />
          </span>
          <span className="flex-1 lg:flex lg:justify-between lg:gap-4">
            <span className="block font-medium">{test}</span>
            <span className="block text-muted">{result}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

function Tools() {
  return (
    <div aria-hidden>
      <Logos names={['Make', 'n8n', 'Zapier']} />
    </div>
  )
}

function Mapping() {
  return (
    <div aria-hidden className="flex items-center gap-2 text-xs text-muted">
      {['Input', 'Decision', 'Owner'].map((s, i) => (
        <span key={s} className="contents">
          {i > 0 && <span className="h-px min-w-2 flex-1 bg-white/20" />}
          <span className="glass-soft rounded-full px-2.5 py-1">{s}</span>
        </span>
      ))}
    </div>
  )
}

function Handover() {
  const items = [[Workflow, 'Logic'], [KeyRound, 'Credentials'], [Link2, 'Dependencies'], [BellRing, 'Alerts']]
  return (
    <div aria-hidden className={`${box} flex flex-1 flex-col p-4 text-sm`}>
      <p className="flex items-center gap-2 border-b border-white/10 pb-3 font-medium">
        <FileText className="size-4 text-signal" strokeWidth={1.8} /> Handover notes
      </p>
      <ul className="mt-3 flex flex-1 flex-col justify-around gap-2.5 text-muted">
        {items.map(([Icon, label]) => (
          <li key={label} className="flex items-center gap-2.5">
            <Icon className="size-4" strokeWidth={1.6} /> {label}
            <Check className="ml-auto size-4 text-signal" strokeWidth={2} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export const VISUALS = {
  extract: Extract,
  routing: Routing,
  approval: Approval,
  apps: Apps,
  rescue: Rescue,
  mapping: Mapping,
  tools: Tools,
  tests: Tests,
  handover: Handover,
}
