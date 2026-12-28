import { BASE, CAP, CX, MID } from './geometry.js'

export const EASE = [0.22, 1, 0.36, 1]

export const MOTION = {
  // Vertical drift of the core, in px of the 1000-unit artboard. Larger = more bob.
  floatDistance: 10,

  // Seconds for one float cycle. Larger = calmer.
  floatSeconds: 6.5,

  // Maximum tilt of the core toward the cursor, in degrees. Keep under ~4.
  tiltDegrees: 3.5,

  // How far the rings and dots slide against the core, in px. 0 = no depth.
  ringParallax: 12,
  backdropParallax: 5,

  // Seconds for one lap of the inner (clockwise) and outer (counter-clockwise) orbit. Larger = stiller.
  orbitSeconds: [70, 95],

  // How visible the orbits and their beads stay while the stack is open. 0 = gone, 1 = unchanged.
  orbitOpenOpacity: 0.15
}

export const ARTBOARD = 1000

/**
 * The exploded view, bottom to top: one run of an automation, from what starts it to who hears
 * about it. Each stage names its icon and the tools on its card (marks in logos.jsx).
 */
export const STAGES = [
  {
    title: 'Trigger',
    items: ['Forms', 'Emails', 'Webhooks'],
    apps: ['Email', 'Google Drive', 'Zapier'],
    icon: 'trigger',
    side: 'right'
  },
  {
    title: 'Validation',
    items: ['Missing fields', 'Formats', 'Duplicates'],
    apps: ['Make', 'n8n'],
    icon: 'validation',
    side: 'left'
  },
  {
    title: 'AI step',
    items: ['Extract', 'Classify', 'Summarise'],
    apps: ['OpenAI', 'Claude', 'OpenRouter'],
    icon: 'ai',
    side: 'right',
    main: true
  },
  {
    title: 'Action',
    items: ['Save records', 'Send emails', 'Update apps'],
    apps: ['Airtable', 'Google Sheets', 'Google Drive'],
    icon: 'action',
    side: 'left'
  },
  {
    title: 'Alert',
    items: ['Failure caught', 'Person told'],
    apps: ['Email'],
    icon: 'alert',
    side: 'right'
  },
]

// The AI layer glows: its plate carries the light and its connector a larger node.
export const isMain = (stage) => Boolean(stage.main)

export const EXPLODE = {
  // Spring that drives the whole reveal. Lower stiffness = slower, softer; higher damping = less settle.
  spring: { stiffness: 105, damping: 25, mass: 1 },

  // Distance between neighbouring plates once apart, in artboard units. Larger = a taller stack.
  gap: 94,

  // How far the AI plate rides above the rest of the stack, in artboard units.
  aiLift: 12,

  // Height of the top plate's face when apart. Raise to move the whole stack down.
  topPlateY: 230,

  // Later plates start a beat behind the AI plate. 0 = all move together; ~0.1 = a clear ripple.
  stagger: 0.05,

  /**
   * Size of each plate when apart, bottom to top, as a fraction of its stacked size.
   * Chosen so every plate's corner sits about the same distance from the centre, which gives
   * every card-to-plate connector the same length. Kept under 1 at the bottom so they clear the cards.
   */
  scales: [0.63, 0.62, 0.7, 1.07, 1.06]
}

/**
 * The stage cards, positioned in percentages of the visual's width per side. The inner edge
 * (edge + width) must clear the opened plates' corners (see EXPLODE.scales); a negative edge
 * overhangs the visual, which only the left side has room for, so it holds the longest title.
 */
export const STAGE_CARDS = {
  left: { edge: -2, width: 31 },
  right: { edge: 0, width: 29 },

  /**
   * Cards only show while the stack is open. They start this many px toward the core and ease
   * out to this many px past their spot.
   */
  restInset: 10,
  outward: 2,

  // Seconds for a bead to run from a card to its plate while the stack is open.
  beadSeconds: 1.6
}

/**
 * The five plates, one per stage, bottom to top, cut from the three stacked slabs so that,
 * together, they are the resting object exactly: the base is two plates, the mid slab is the AI
 * plate, the cap is two.
 */
export const PLATE_SLABS = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, top: BASE.top, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, top: CAP.top, depth: 7 }
]

export const AI_PLATE = 2

// Where each plate's top face sits once apart, and how far it travels to get there.
export const TARGET_TOPS = PLATE_SLABS.map(
  (_, i) => EXPLODE.topPlateY + (PLATE_SLABS.length - 1 - i) * EXPLODE.gap - (i === AI_PLATE ? EXPLODE.aiLift : 0)
)

export const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top)

export const clamp = (v) => Math.min(1, Math.max(0, v))

// Progress of one plate, 0 stacked to 1 apart. The AI plate leads; the rest follow at a stagger.
export const plateProgress = (i, p) => {
  const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger

  return clamp((p - delay) / (1 - delay))
}

export const plateY = (i, p) => TRAVEL[i] * plateProgress(i, p)
export const plateScale = (i, p) => 1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p)

// Screen x of a plate's left/right corner tip once apart (rounded corners pull the tip in).
export const tipOffset = (i) => {
  const { half, radius } = PLATE_SLABS[i]

  return 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i]
}

export const tipX = (i, side) => CX + (side === 'right' ? 1 : -1) * tipOffset(i)

// Screen y of the side corners (half way down the plate) once apart.
export const cornerY = (i) => TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2
